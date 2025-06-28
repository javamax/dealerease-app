import { motion } from 'framer-motion';
import { useMemo } from 'react';
import type { Variants } from 'framer-motion';

export const NeuralNetworkBackground = () => {
  // Генерация точек в виде структурированной сетки
  const nodes = useMemo(() => {
    const gridSize = 5;
    const spacing = 100 / (gridSize - 1);
    const nodes = [];

    // Основные узлы сетки
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        nodes.push({
          id: `${x}-${y}`,
          x: x * spacing + (Math.random() - 0.5) * 10,
          y: y * spacing + (Math.random() - 0.5) * 10,
          size: Math.random() * 2 + 1,
          isMajor: Math.random() > 0.7,
        });
      }
    }

    // Дополнительные случайные точки
    for (let i = 0; i < 8; i++) {
      nodes.push({
        id: `rnd-${i}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.5 + 0.5,
        isMajor: false,
      });
    }

    return nodes;
  }, []);

  // Генерация соединений
  const connections = useMemo(() => {
    const conns = [];
    const majorNodes = nodes.filter((node) => node.isMajor);

    // Соединяем основные узлы
    for (let i = 0; i < majorNodes.length; i++) {
      for (let j = i + 1; j < majorNodes.length; j++) {
        const distance = Math.sqrt(
          Math.pow(majorNodes[i].x - majorNodes[j].x, 2) + Math.pow(majorNodes[i].y - majorNodes[j].y, 2),
        );

        if (distance < 40) {
          conns.push({
            from: majorNodes[i],
            to: majorNodes[j],
            opacity: 0.15,
            hasPulse: true,
            pulseDirection: i % 2 === 0 ? 'forward' : 'backward',
            distance,
          });
        }
      }
    }

    // Случайные соединения для второстепенных узлов
    nodes.forEach((node) => {
      if (!node.isMajor && Math.random() > 0.7) {
        const closestMajor = majorNodes.reduce((prev, curr) => {
          const prevDist = Math.sqrt(Math.pow(prev.x - node.x, 2) + Math.pow(prev.y - node.y, 2));
          const currDist = Math.sqrt(Math.pow(curr.x - node.x, 2) + Math.pow(curr.y - node.y, 2));
          return currDist < prevDist ? curr : prev;
        });

        conns.push({
          from: node,
          to: closestMajor,
          opacity: 0.1,
          hasPulse: false,
        });
      }
    });

    return conns;
  }, [nodes]);

  // Анимация узлов
  const nodeVariants: Variants = {
    animate: (isMajor) => ({
      scale: [1, isMajor ? 1.3 : 1.1, 1],
      transition: {
        duration: isMajor ? 4 : 6,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
      },
    }),
  };

  return (
    <motion.div
      className='absolute inset-0 z-0 overflow-hidden'
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.4 }}
      transition={{ duration: 1.5 }}
    >
      {/* Соединения */}
      <svg className='absolute inset-0 h-full w-full'>
        {connections.map((conn, i) => (
          <g key={i}>
            <motion.line
              x1={`${conn.from.x}%`}
              y1={`${conn.from.y}%`}
              x2={`${conn.to.x}%`}
              y2={`${conn.to.y}%`}
              stroke='rgba(96, 165, 250, 0.2)'
              strokeWidth='0.5'
              strokeLinecap='round'
            />

            {conn.hasPulse && (
              <motion.line
                x1={`${conn.from.x}%`}
                y1={`${conn.from.y}%`}
                x2={`${conn.to.x}%`}
                y2={`${conn.to.y}%`}
                stroke='rgba(96, 165, 250, 1)'
                strokeWidth='1'
                strokeLinecap='round'
                initial={{
                  strokeDasharray: '0 100',
                  opacity: 0,
                }}
                animate={{
                  strokeDasharray: ['0 100', '100 0'],
                  opacity: [0, 0.8, 0],
                }}
                transition={{
                  duration: conn.distance / 20,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: Math.random() * 2,
                }}
              />
            )}
          </g>
        ))}
      </svg>

      {/* Точки */}
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className={`absolute rounded-full ${node.isMajor ? 'bg-blue-400' : 'bg-blue-300'}`}
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            width: `${node.size}px`,
            height: `${node.size}px`,
          }}
          variants={nodeVariants}
          animate='animate'
          custom={node.isMajor}
        />
      ))}
    </motion.div>
  );
};
