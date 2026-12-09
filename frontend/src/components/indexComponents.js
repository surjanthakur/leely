import { lazy } from 'react';

const DashboardRedirectButton = lazy(() => import('./DashboardRedirectButton.jsx'));

const HeroPage = lazy(() => import('./homePage/Hero.jsx'));
const Features = lazy(() => import('./homePage/Features.jsx'));
const FinalCTA = lazy(() => import('./homePage/FinalCTA.jsx'));

const Footer = lazy(() => import('./Footer.jsx'));
const Navbar = lazy(() => import('./Navbar.jsx'));
const AgentLoader = lazy(() => import('./AgentLoader.jsx'));
const SettingsPopupWindow = lazy(() => import('./settingsWindow.jsx'));

export {
  SettingsPopupWindow,
  AgentLoader,
  DashboardRedirectButton,
  Footer,
  Navbar,
  HeroPage,
  Features,
  FinalCTA,
};
