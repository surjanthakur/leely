import { lazy } from 'react';

const DashboardRedirectButton = lazy(() => import('./DashboardRedirectButton.jsx'));

import HeroPage from './homePage/Hero.jsx';
import Features from './homePage/Features.jsx';
import FinalCTA from './homePage/FinalCTA.jsx';

import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';
import AgentLoader from './AgentLoader.jsx';
import SettingsPopupWindow from './settingsWindow.jsx';
import FiltersWindow from './FiltersWindow.jsx';
import UserChats from './UserChats.jsx';

export {
  SettingsPopupWindow,
  AgentLoader,
  DashboardRedirectButton,
  FiltersWindow,
  Footer,
  Navbar,
  HeroPage,
  Features,
  FinalCTA,
  UserChats,
};
