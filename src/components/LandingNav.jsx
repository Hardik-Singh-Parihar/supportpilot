import { Menu, Menubar } from '@animate-ui/react/primitives/base-ui';
import './LandingNav.css';

export function LandingNav({ onNavigate, onOpenAuth }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-nav-wrap">
      <Menubar className="landing-menubar">
        <Menu.Root>
          <Menu.Trigger className="landing-menu-trigger">Product</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={10}>
              <Menu.Popup className="landing-menu-popup">
                <Menu.Item className="landing-menu-item" onClick={() => scrollTo('how-it-works')}>
                  How it works
                </Menu.Item>
                <Menu.Item className="landing-menu-item" onClick={() => scrollTo('why-escalation')}>
                  Why escalation matters
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>

        <Menu.Root>
          <Menu.Trigger className="landing-menu-trigger">Stack</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={10}>
              <Menu.Popup className="landing-menu-popup">
                <Menu.Item className="landing-menu-item" onClick={() => scrollTo('built-with')}>
                  Built with
                </Menu.Item>
                <Menu.Item className="landing-menu-item" onClick={() => onNavigate('/dashboard')}>
                  Live dashboard
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>

        <Menu.Root>
          <Menu.Trigger className="landing-menu-trigger">Account</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={10}>
              <Menu.Popup className="landing-menu-popup">
                <Menu.Item className="landing-menu-item" onClick={onOpenAuth}>
                  Sign in
                </Menu.Item>
                <Menu.Item className="landing-menu-item" onClick={onOpenAuth}>
                  Sign up
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menubar>
    </div>
  );
}
