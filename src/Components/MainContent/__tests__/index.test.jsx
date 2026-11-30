import React from 'react';
import {
  render,
  screen,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';

import configsReducer from '../../../Containers/App/configsSlice';
import melodiesReducer from '../../MelodyEditor/melodiesSlice';
import settingsReducer, { update as updateSettings } from '../../AppSettings/settingsSlice';
import serialReducer, {
  setFourWay,
  setOpen,
} from '../../../Containers/App/serialSlice';
import stateReducer, {
  setOffline,
  setReading,
  setSelecting,
  setWriting,
} from '../../../Containers/App/stateSlice';
import logReducer from '../../Log/logSlice';
import escsReducer, {
  setMaster,
  setIndividual,
  setConnected,
  setTargets,
} from '../../../Containers/App/escsSlice';
import mspReducer, { set } from '../../../Containers/App/mspSlice';


jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key,
    i18n: { exists: () => false },
  }),
}));

let onWriteSetup;
let onSettingsUpdate;
let onSingleMotorSpeed;
let onSingleFlash;
let onSelectFirmwareForAll;
let onResetDefaultls;
let onReadEscs;
let onLocalSubmit;
let onIndividualSettingsUpdate;
let onFlashUrl;
let onCancelFirmwareSelection;
let onAllMotorSpeed;
let onOpenMelodyEditor;
let MainContent;

function setupTestStore() {
  const refObj = {};

  beforeEach(() => {
    const store = configureStore({
      reducer: {
        configs: configsReducer,
        escs: escsReducer,
        log: logReducer,
        melodies: melodiesReducer,
        msp: mspReducer,
        settings: settingsReducer,
        serial: serialReducer,
        state: stateReducer,
      },
    });
    refObj.store = store;
    refObj.wrapper = ({ children }) => (
      <Provider store={store}>
        {children}
      </Provider>
    );
  });

  return refObj;
}

describe('MainContent', () => {
  const storeRef = setupTestStore();

  beforeAll(async () => {
    /**
     * require component instead of import so that we can properly
     * pre-populate the local storage
     */
    MainContent = require('../').default;
  });

  beforeEach(() => {
    onWriteSetup = jest.fn();
    onSettingsUpdate = jest.fn();
    onSingleMotorSpeed = jest.fn();
    onSingleFlash = jest.fn();
    onSelectFirmwareForAll = jest.fn();
    onResetDefaultls = jest.fn();
    onReadEscs = jest.fn();
    onLocalSubmit = jest.fn();
    onIndividualSettingsUpdate = jest.fn();
    onFlashUrl = jest.fn();
    onCancelFirmwareSelection = jest.fn();
    onAllMotorSpeed = jest.fn();
    onOpenMelodyEditor = jest.fn();
  });

  it('should display main content', () => {
    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/homeWelcome/i)).toBeInTheDocument();
    expect(screen.getByText(/betaWarningLine1/i)).toBeInTheDocument();
    expect(screen.getByText(/betaWarningLine2/i)).toBeInTheDocument();
    expect(screen.getByText(/homeDisclaimerHeader/i)).toBeInTheDocument();
    expect(screen.getByText(/homeDisclaimerTextLine1/i)).toBeInTheDocument();
    expect(screen.getByText(/homeDisclaimerTextLine2/i)).toBeInTheDocument();
    expect(screen.getByText(/homeAttributionHeader/i)).toBeInTheDocument();
    expect(screen.getByText(/homeAttributionText/i)).toBeInTheDocument();
    expect(screen.getByText(/homeExperimental/i)).toBeInTheDocument();
    expect(screen.getByText(/homeVersionInfo/i)).toBeInTheDocument();
    expect(screen.getByText(/blhelisTextLine1/i)).toBeInTheDocument();
    expect(screen.getByText(/blhelisTextLine2/i)).toBeInTheDocument();
    expect(screen.getByText(/bluejayTextLine1/i)).toBeInTheDocument();
    expect(screen.getByText(/bluejayTextLine2/i)).toBeInTheDocument();
    expect(screen.getByText(/am32MovedLine1/i)).toBeInTheDocument();
    expect(screen.getByText(/am32MovedLine2/i)).toBeInTheDocument();
    expect(screen.getByText(/am32MovedLine3/i)).toBeInTheDocument();
    expect(screen.getByText(/homeDiscordHeader/i)).toBeInTheDocument();
    expect(screen.getByText(/homeDiscordText/i)).toBeInTheDocument();
    expect(screen.getByText(/homeChinaHeader/i)).toBeInTheDocument();
    expect(screen.getByText(/homeChinaText/i)).toBeInTheDocument();
    expect(screen.getByText(/homeContributionHeader/i)).toBeInTheDocument();
    expect(screen.getByText(/homeContributionText/i)).toBeInTheDocument();
    expect(screen.getByText(/homeContributionHeader/i)).toBeInTheDocument();
    expect(screen.getByText(/whatsNextHeader/i)).toBeInTheDocument();
    expect(screen.getByText(/whatsNextText/i)).toBeInTheDocument();
    expect(screen.getByText(/defaultChangelogTitle/i)).toBeInTheDocument();
    expect(screen.getByText(/defaultChangelogHead/i)).toBeInTheDocument();
  });

  it('should display with open port', () => {
    storeRef.store.dispatch(setOpen(true));

    const onWriteSetup = jest.fn();
    const onSettingsUpdate = jest.fn();
    const onSingleMotorSpeed = jest.fn();
    const onSingleFlash = jest.fn();
    const onSelectFirmwareForAll = jest.fn();
    const onResetDefaultls = jest.fn();
    const onReadEscs = jest.fn();
    const onLocalSubmit = jest.fn();
    const onIndividualSettingsUpdate = jest.fn();
    const onFlashUrl = jest.fn();
    const onCancelFirmwareSelection = jest.fn();
    const onAllMotorSpeed = jest.fn();
    const onOpenMelodyEditor = jest.fn();

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/notePropsOff/i)).toBeInTheDocument();
    expect(screen.getByText(/noteConnectPower/i)).toBeInTheDocument();
    expect(screen.getByText('motorControl')).toBeInTheDocument();
    expect(screen.getByText(/enableMotorControl/i)).toBeInTheDocument();
    expect(screen.getByText(/masterSpeed/i)).toBeInTheDocument();

    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();
  });

  it('should hide the safety warnings when disabled in the settings', () => {
    storeRef.store.dispatch(setOpen(true));
    storeRef.store.dispatch(updateSettings({
      name: 'hideWarnings',
      value: true,
    }));

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.queryByText(/notePropsOff/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/noteConnectPower/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/warningRadio/i)).not.toBeInTheDocument();

    // The rest of the page is unaffected
    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();
  });

  it('should display when selecting', () => {
    storeRef.store.dispatch(setSelecting(true));
    storeRef.store.dispatch(setOpen(true));

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/forceFlashText/i)).toBeInTheDocument();
    expect(screen.getByText(/forceFlashHint/i)).toBeInTheDocument();
    expect(screen.getByText(/forceFlashText/i)).toBeInTheDocument();

    expect(screen.getByText("escButtonSelect")).toBeInTheDocument();
    expect(screen.getByText(/escButtonSelectLocally/i)).toBeInTheDocument();
    expect(screen.getByText(/buttonCancel/i)).toBeInTheDocument();

    expect(screen.getByText(/selectFirmware/i)).toBeInTheDocument();
    expect(screen.getByText(/selectTarget/i)).toBeInTheDocument();
  });

  it('should display when flashing', () => {
    storeRef.store.dispatch(setOpen(true));

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/notePropsOff/i)).toBeInTheDocument();
    expect(screen.getByText(/noteConnectPower/i)).toBeInTheDocument();
    expect(screen.getByText('motorControl')).toBeInTheDocument();
    expect(screen.getByText(/enableMotorControl/i)).toBeInTheDocument();
    expect(screen.getByText(/masterSpeed/i)).toBeInTheDocument();

    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();
  });

  it('should not display motor controls when writing', () => {
    storeRef.store.dispatch(setOpen(true));
    storeRef.store.dispatch(setReading(true));

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/notePropsOff/i)).toBeInTheDocument();
    expect(screen.getByText(/noteConnectPower/i)).toBeInTheDocument();

    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();

    expect(screen.queryByText(/enableMotorControl/i)).not.toBeInTheDocument();
    expect(screen.queryByText('motorControl')).not.toBeInTheDocument();
    expect(screen.queryByText(/masterSpeed/i)).not.toBeInTheDocument();
  });

  it('should display when writing', () => {
    storeRef.store.dispatch(setOpen(true));

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/notePropsOff/i)).toBeInTheDocument();
    expect(screen.getByText(/noteConnectPower/i)).toBeInTheDocument();
    expect(screen.getByText('motorControl')).toBeInTheDocument();
    expect(screen.getByText(/enableMotorControl/i)).toBeInTheDocument();
    expect(screen.getByText(/masterSpeed/i)).toBeInTheDocument();

    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();
  });

  it('should display when reading', () => {
    storeRef.store.dispatch(setOpen(true));

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/notePropsOff/i)).toBeInTheDocument();
    expect(screen.getByText(/noteConnectPower/i)).toBeInTheDocument();

    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();
  });

  it('should display when reading with ESC', () => {
    storeRef.store.dispatch(setOpen(true));

    const settings = {
      LAYOUT_REVISION: 0,
      MAIN_REVISION: 1,
      SUB_REVISION: 2,
      NAME: 'NAME',
    };

    const escs = [
      {
        index: 0,
        meta: { available: true },
        settings: {
          LAYOUT_REVISION: 0,
          MODE: 0,
          STARTUP_BEEP: 0,
        },
        bootloaderRevision: 'bl 23',
        individualSettings: {
          LAYOUT_REVISION: 0,
          MAIN_REVISION: 1,
          SUB_REVISION: 200,
          NAME: 'FW Name',
          MOTOR_DIRECTION: 1,
          _PPM_MIN_THROTTLE: 125,
          STARTUP_BEEP: 1,
        },
        individualSettingsDescriptions: {
          base: [
            {
              name: 'MOTOR_DIRECTION',
              type: 'enum',
              label: 'escMotorDirection',
              options: [
                {
                  value: '1',
                  label: 'Normal',
                },
                {
                  value: '2',
                  label: 'Reversed',
                },
                {
                  value: '3',
                  label: 'Bidirectional',
                },
                {
                  value: '4',
                  label: 'Bidirectional Reversed',
                },
              ],
            },
            {
              name: '_PPM_MIN_THROTTLE',
              type: 'number',
              min: 1000,
              max: 1500,
              step: 4,
              label: 'escPPMMinThrottle',
              offset: 1000,
              factor: 4,
              suffix: ' μs',
            },
            {
              name: 'STARTUP_BEEP',
              type: 'bool',
              label: 'escStartupBeep',
            },
            {
              name: 'IVALID',
              type: 'IVALID',
              label: 'invalid',
            },
            {
              name: '_PPM_CENTER_THROTTLE',
              type: 'number',
              min: 1000,
              max: 2020,
              step: 4,
              label: 'escPPMCenterThrottle',
              offset: 1000,
              factor: 4,
              suffix: ' μs',
              visibleIf: (settings) => [3, 4].includes(settings.MOTOR_DIRECTION),
            },
          ],
        },
      },
    ];

    render(
      <MainContent
        escs={escs}
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
        settings={settings}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/notePropsOff/i)).toBeInTheDocument();
    expect(screen.getByText(/noteConnectPower/i)).toBeInTheDocument();

    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();
  });

  it('should display when writing with ESC', () => {
    storeRef.store.dispatch(setWriting(true));
    storeRef.store.dispatch(setOpen(true));

    const escs = [
      {
        index: 0,
        meta: { available: true },
        settings: {
          MODE: 0,
          STARTUP_BEEP: 0,
        },
        bootloaderRevision: 'bl 23',
        individualSettings: {
          MAIN_REVISION: 1,
          SUB_REVISION: 200,
          NAME: 'FW Name',
          MOTOR_DIRECTION: 1,
          _PPM_MIN_THROTTLE: 125,
          STARTUP_BEEP: 1,
        },
        individualSettingsDescriptions: {
          base: [
            {
              name: 'MOTOR_DIRECTION',
              type: 'enum',
              label: 'escMotorDirection',
              options: [
                {
                  value: '1',
                  label: 'Normal',
                },
                {
                  value: '2',
                  label: 'Reversed',
                },
                {
                  value: '3',
                  label: 'Bidirectional',
                },
                {
                  value: '4',
                  label: 'Bidirectional Reversed',
                },
              ],
            },
            {
              name: '_PPM_MIN_THROTTLE',
              type: 'number',
              min: 1000,
              max: 1500,
              step: 4,
              label: 'escPPMMinThrottle',
              offset: 1000,
              factor: 4,
              suffix: ' μs',
            },
            {
              name: 'STARTUP_BEEP',
              type: 'bool',
              label: 'escStartupBeep',
            },
            {
              name: 'IVALID',
              type: 'IVALID',
              label: 'invalid',
            },
            {
              name: '_PPM_CENTER_THROTTLE',
              type: 'number',
              min: 1000,
              max: 2020,
              step: 4,
              label: 'escPPMCenterThrottle',
              offset: 1000,
              factor: 4,
              suffix: ' μs',
              visibleIf: (settings) => [3, 4].includes(settings.MOTOR_DIRECTION),
            },
          ],
        },
      },
    ];

    const settings = {
      LAYOUT_REVISION: 0,
      MAIN_REVISION: 1,
      SUB_REVISION: 2,
      NAME: 'NAME',
    };

    render(
      <MainContent
        escs={escs}
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
        settings={settings}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/notePropsOff/i)).toBeInTheDocument();
    expect(screen.getByText(/noteConnectPower/i)).toBeInTheDocument();

    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();
  });

  it('should display when selecting with ESC', () => {
    storeRef.store.dispatch(setSelecting(true));
    storeRef.store.dispatch(setOpen(true));

    const escs = [
      {
        index: 0,
        meta: { available: true },
        settings: {
          MODE: 0,
          STARTUP_BEEP: 0,
        },
        bootloaderRevision: 'bl 23',
        individualSettings: {
          MAIN_REVISION: 1,
          SUB_REVISION: 200,
          NAME: 'FW Name',
          MOTOR_DIRECTION: 1,
          _PPM_MIN_THROTTLE: 125,
          STARTUP_BEEP: 1,
          STARTUP_MELODY: [],
        },
        individualSettingsDescriptions: {
          base: [
            {
              name: 'MOTOR_DIRECTION',
              type: 'enum',
              label: 'escMotorDirection',
              options: [
                {
                  value: '1',
                  label: 'Normal',
                },
                {
                  value: '2',
                  label: 'Reversed',
                },
                {
                  value: '3',
                  label: 'Bidirectional',
                },
                {
                  value: '4',
                  label: 'Bidirectional Reversed',
                },
              ],
            },
            {
              name: '_PPM_MIN_THROTTLE',
              type: 'number',
              min: 1000,
              max: 1500,
              step: 4,
              label: 'escPPMMinThrottle',
              offset: 1000,
              factor: 4,
              suffix: ' μs',
            },
            {
              name: 'STARTUP_BEEP',
              type: 'bool',
              label: 'escStartupBeep',
            },
            {
              name: 'IVALID',
              type: 'IVALID',
              label: 'invalid',
            },
            {
              name: '_PPM_CENTER_THROTTLE',
              type: 'number',
              min: 1000,
              max: 2020,
              step: 4,
              label: 'escPPMCenterThrottle',
              offset: 1000,
              factor: 4,
              suffix: ' μs',
              visibleIf: (settings) => [3, 4].includes(settings.MOTOR_DIRECTION),
            },
          ],
        },
      },
    ];

    render(
      <MainContent
        escs={escs}
        flashTargets={[0]}
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/forceFlashText/i)).toBeInTheDocument();
    expect(screen.getByText(/forceFlashHint/i)).toBeInTheDocument();
    expect(screen.getByText(/forceFlashText/i)).toBeInTheDocument();
  });

  it('should display with fourWay active', () => {
    storeRef.store.dispatch(setOpen(true));
    storeRef.store.dispatch(setFourWay(true));

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/notePropsOff/i)).toBeInTheDocument();
    expect(screen.getByText(/noteConnectPower/i)).toBeInTheDocument();
    expect(screen.queryByText('motorControl')).not.toBeInTheDocument();

    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();
  });

  it('should display with 3D mode active', () => {
    storeRef.store.dispatch(setOpen(true));
    storeRef.store.dispatch(set({ "3D": true }));

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/notePropsOff/i)).toBeInTheDocument();
    expect(screen.getByText(/noteConnectPower/i)).toBeInTheDocument();
    expect(screen.getByText('motorControl')).toBeInTheDocument();

    expect(screen.getByText(/escButtonFlashAll/i)).toBeInTheDocument();
  });

  it('should display warning when wrong dead-time detected', () => {
    storeRef.store.dispatch(setConnected(4));
    storeRef.store.dispatch(setTargets([0]));
    storeRef.store.dispatch(setSelecting(true));
    storeRef.store.dispatch(setOpen(true));

    const settings = {
      LAYOUT_REVISION: 0,
      MAIN_REVISION: 1,
      SUB_REVISION: 2,
      NAME: 'NAME',
    };
    storeRef.store.dispatch(setMaster(settings));

    const escs = [
      {
        index: 0,
        make: 'make',
        actualMake: 'actualMake',
        meta: { available: true },
        settings: {
          LAYOUT_REVISION: 0,
          MODE: 0,
          STARTUP_BEEP: 0,
        },
        bootloaderRevision: 'bl 23',
        individualSettings: {
          LAYOUT_REVISION: 0,
          MAIN_REVISION: 1,
          SUB_REVISION: 200,
          NAME: 'FW Name',
          MOTOR_DIRECTION: 1,
          _PPM_MIN_THROTTLE: 125,
          STARTUP_BEEP: 1,
        },
      },
    ];
    storeRef.store.dispatch(setIndividual(escs));

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCancelFirmwareSelection={onCancelFirmwareSelection}
        onFlashUrl={onFlashUrl}
        onIndividualSettingsUpdate={onIndividualSettingsUpdate}
        onLocalSubmit={onLocalSubmit}
        onOpenMelodyEditor={onOpenMelodyEditor}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSelectFirmwareForAll={onSelectFirmwareForAll}
        onSettingsUpdate={onSettingsUpdate}
        onSingleFlash={onSingleFlash}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText(/mistaggedLine1/i)).toBeInTheDocument();
  });

  it('should only edit and save the settings of a file offline', () => {
    const {
      buildSettingsFile,
      getFileEscs,
    } = require('../../../utils/SettingsFile');
    const { getMasterSettings } = require('../../../utils/helpers/Settings');
    const escs = getFileEscs(buildSettingsFile([{
      index: 0,
      firmwareName: 'Bluejay',
      layoutRevision: '208',
      settings: {
        NAME: 'Bluejay',
        LAYOUT: '#J_H_40#',
        LAYOUT_REVISION: 208,
        MAIN_REVISION: 0,
        SUB_REVISION: 21,
        BEEP_STRENGTH: 40,
        MOTOR_DIRECTION: 1,
      },
    }], 1));
    storeRef.store.dispatch(setIndividual(escs));
    storeRef.store.dispatch(setMaster(getMasterSettings(escs)));
    storeRef.store.dispatch(setConnected(1));
    storeRef.store.dispatch(setOffline(true));

    const onCloseSettingsFile = jest.fn();
    const onSaveSettings = jest.fn();

    render(
      <MainContent
        onAllMotorSpeed={onAllMotorSpeed}
        onCloseSettingsFile={onCloseSettingsFile}
        onFirmwareDump={jest.fn()}
        onFlashUrl={onFlashUrl}
        onLocalSubmit={onLocalSubmit}
        onReadEscs={onReadEscs}
        onResetDefaultls={onResetDefaultls}
        onSaveSettings={onSaveSettings}
        onSingleMotorSpeed={onSingleMotorSpeed}
        onWriteSetup={onWriteSetup}
        progressReferences={[]}
      />,
      { wrapper: storeRef.wrapper }
    );

    expect(screen.getByText('settingsFileOffline')).toBeInTheDocument();
    expect(screen.getByText(/J-H-40 - Bluejay, 0.21.0/)).toBeInTheDocument();
    expect(screen.getByText('escButtonFlash')).toBeDisabled();
    screen.getAllByRole('combobox').forEach((select) => {
      expect(select).toBeEnabled();
    });

    expect(screen.queryByText('homeWelcome')).not.toBeInTheDocument();
    expect(screen.queryByText('escButtonRead')).not.toBeInTheDocument();
    expect(screen.queryByText('escButtonWrite')).not.toBeInTheDocument();
    expect(screen.queryByText('escButtonFlashAll')).not.toBeInTheDocument();
    expect(screen.queryByText('resetDefaults')).not.toBeInTheDocument();
    expect(screen.queryByText('escButtonLoadSettings')).not.toBeInTheDocument();
    expect(screen.queryByText('motorControl')).not.toBeInTheDocument();

    userEvent.click(screen.getByText('escButtonSaveSettings'));
    expect(onSaveSettings).toHaveBeenCalled();

    userEvent.click(screen.getByText('escButtonCloseSettingsFile'));
    expect(onCloseSettingsFile).toHaveBeenCalled();
  });
});
