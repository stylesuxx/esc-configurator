import React from 'react';
import {
  render, screen, act,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';

import Home from '../';

import melodiesReducer from '../../MelodyEditor/melodiesSlice';

jest.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key) => key }) }));

function setupTestStore() {
  const refObj = {};

  beforeEach(() => {
    const store = configureStore({ reducer: { melodies: melodiesReducer } });
    refObj.store = store;
    refObj.wrapper = ({ children }) => (
      <Provider store={store}>
        {children}
      </Provider>
    );
  });

  return refObj;
}

describe('Home', () => {
  const storeRef = setupTestStore();

  it('should render home screen', async () => {
    const onChangePort = jest.fn();
    const onConnect = jest.fn();
    const onDisconnect = jest.fn();
    const onSetPort = jest.fn();
    const prompt = jest.fn();

    render(
      <Home
        onChangePort={onChangePort}
        onConnect={onConnect}
        onDisconnect={onDisconnect}
        onOpenSettingsFile={jest.fn()}
        onSetPort={onSetPort}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText('homeWelcome')).toBeInTheDocument();
    expect(screen.getByText('homeInstallLine1')).toBeInTheDocument();
    expect(screen.getByText('homeInstallLine2')).toBeInTheDocument();
    expect(screen.getByText('addToHomeScreen')).toBeInTheDocument();
    expect(screen.getByText('betaWarningLine1')).toBeInTheDocument();
    expect(screen.getByText('betaWarningLine2')).toBeInTheDocument();
    expect(screen.getByText('homeOtherVersionsHeader')).toBeInTheDocument();
    expect(screen.getByText('homeOtherVersions')).toBeInTheDocument();
    expect(screen.getByText('homeDisclaimerHeader')).toBeInTheDocument();
    expect(screen.getByText('homeDisclaimerTextLine1')).toBeInTheDocument();
    expect(screen.getByText('homeAttributionHeader')).toBeInTheDocument();
    expect(screen.getByText('homeDisclaimerTextLine1')).toBeInTheDocument();
    expect(screen.getByText('homeDisclaimerTextLine2')).toBeInTheDocument();
    expect(screen.getByText('homeDisclaimerTextLine3')).toBeInTheDocument();
    expect(screen.getByText('homeDisclaimerTextLine4')).toBeInTheDocument();
    expect(screen.getByText('homeDisclaimerTextLine5')).toBeInTheDocument();
    expect(screen.getByText('homeAttributionHeader')).toBeInTheDocument();
    expect(screen.getByText('homeAttributionText')).toBeInTheDocument();
    expect(screen.getByText('homeExperimental')).toBeInTheDocument();
    expect(screen.getByText('homeVersionInfo')).toBeInTheDocument();
    expect(screen.getByText('blhelisTextLine1')).toBeInTheDocument();
    expect(screen.getByText('bluejayTextLine1')).toBeInTheDocument();
    expect(screen.getByText('openMelodyEditor')).toBeInTheDocument();
    expect(screen.getByText('am32MovedLine1')).toBeInTheDocument();
    expect(screen.getByText('am32MovedLine3')).toBeInTheDocument();
    expect(screen.getByText('homeDiscordHeader')).toBeInTheDocument();
    expect(screen.getByText('homeDiscordText')).toBeInTheDocument();
    expect(screen.getByText('homeChinaHeader')).toBeInTheDocument();
    expect(screen.getByText('homeChinaText')).toBeInTheDocument();
    expect(screen.getByText('homeContributionHeader')).toBeInTheDocument();
    expect(screen.getByText('homeContributionText')).toBeInTheDocument();
    expect(screen.getByText('whatsNextHeader')).toBeInTheDocument();
    expect(screen.getByText('whatsNextText')).toBeInTheDocument();

    userEvent.click(screen.getByText(/addToHomeScreen/i));

    class BeforeInstallPromptEvent extends Event {
      prompt = () => prompt();
    }

    act(() => {
      const event = new BeforeInstallPromptEvent('beforeinstallprompt');
      window.dispatchEvent(event);
    });

    userEvent.click(screen.getByText(/addToHomeScreen/i));
    expect(prompt).toHaveBeenCalled();
  });

  it('should open a settings file to edit it offline', () => {
    const onOpenSettingsFile = jest.fn();

    render(
      <Home onOpenSettingsFile={onOpenSettingsFile} />,
      { wrapper: storeRef.wrapper }
    );

    const input = screen.getByTestId('input-settings-file');
    const click = jest.spyOn(input, 'click');
    userEvent.click(screen.getByText('homeOfflineOpen'));
    expect(click).toHaveBeenCalled();

    const file = new File(['{}'], 'esc-settings.json', { type: 'application/json' });
    userEvent.upload(input, file);
    expect(onOpenSettingsFile.mock.calls[0][0].target.files[0]).toBe(file);
  });
});
