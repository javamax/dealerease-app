import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Link } from 'react-router-dom';

export const NavBar = () => {
  return (
    <NavigationMenu viewport={false} className='z-10'>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link to='/'>Home</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link to='/'> AI Agent</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Videos</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className='grid w-[300px] gap-4'>
              <li>
                <NavigationMenuLink asChild>
                  <Link to='#'>
                    <div className='font-medium'>Product Demos</div>
                    <div className='text-muted-foreground'>See our AI tools in action for dealerships</div>
                  </Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link to='#'>
                    <div className='font-medium'>Customer Stories</div>
                    <div className='text-muted-foreground'>How dealers 2X sales with our platform</div>
                  </Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link to='#'>
                    <div className='font-medium'>How-To Guides</div>
                    <div className='text-muted-foreground'>Master DealerEase in 5 minutes</div>
                  </Link>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Features</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className='grid w-[200px] gap-4'>
              <li>
                <NavigationMenuLink asChild>
                  <Link to='#'>Bronze</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link to='#'>Silver</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link to='#'>Gold</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link to='#'>Platinum</Link>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link to='/'>About</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link to='/'>Contact</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link to='/'>FAQ</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link to='/'>Log in</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

{
  /* <NavigationMenuItem>
  <NavigationMenuTrigger>List</NavigationMenuTrigger>
  <NavigationMenuContent>
    <ul className='grid w-[300px] gap-4'>
      <li>
        <NavigationMenuLink asChild>
          <Link to='#'>
            <div className='font-medium'>Components</div>
            <div className='text-muted-foreground'>Browse all components in the library.</div>
          </Link>
        </NavigationMenuLink>
        <NavigationMenuLink asChild>
          <Link to='#'>
            <div className='font-medium'>Documentation</div>
            <div className='text-muted-foreground'>Learn how to use the library.</div>
          </Link>
        </NavigationMenuLink>
        <NavigationMenuLink asChild>
          <Link to='#'>
            <div className='font-medium'>Blog</div>
            <div className='text-muted-foreground'>Read our latest blog posts.</div>
          </Link>
        </NavigationMenuLink>
      </li>
    </ul>
  </NavigationMenuContent>
</NavigationMenuItem>; */
}
