import React, {
  useCallback,
  forwardRef,
  useImperativeHandle,
  useState,
} from 'react';
import {
  useDispatch,
  useSelector,
} from 'react-redux';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';

import SettingsHandler from './SettingsHandler';
import { getSource } from '../../../../utils/helpers/General';

import { selectSettingsObject } from '../../../AppSettings/settingsSlice';
import {
  selectCanEdit,
  selectCanFlash,
  setSelecting,
} from '../../../../Containers/App/stateSlice';
import {
  setIndividualAtIndex,
  setTargets,
} from '../../../../Containers/App/escsSlice';

import './style.scss';

const Esc = forwardRef(({
  esc,
  index,
  onFirmwareDump,
}, ref) => {
  const { t } = useTranslation('common');

  const dispatch = useDispatch();

  const canEdit = useSelector(selectCanEdit);
  const canFlash = useSelector(selectCanFlash);

  const {
    directInput,
    disableCommon,
    enableAdvanced,
  } = useSelector(selectSettingsObject);

  // Settings of unsupported firmware are not shown, their layout is unreliable
  let source = null;
  if(esc.supported !== false) {
    source = getSource(esc.firmwareName);
  }
  const commonSettingsDescriptions = source ? source.getCommonSettings(esc.layoutRevision) : null;
  const descriptions = source ? source.getIndividualSettings(esc.layoutRevision) : null;

  const commonSettings = esc.settings;
  const settings = esc.individualSettings;

  const name = esc.displayName ? esc.displayName : 'Unsupported/Unrecognized';
  const title = `ESC ${(index + 1)}: ${name}`;

  const [progress, setProgress] = useState(0);

  useImperativeHandle(ref, () => ({
    setProgress(progress) {
      setProgress(progress);
    },
  }));

  const onFlash = useCallback(() => {
    dispatch(setTargets([index]));
    dispatch(setSelecting(true));
  }, [dispatch, index]);

  const updateSettings = useCallback((individualSettings) => {
    const settings = {
      ...esc,
      individualSettings,
    };

    dispatch(setIndividualAtIndex({
      index,
      settings,
    }));
  }, [dispatch, esc, index]);

  const updateCommonSettings = useCallback((settings) => {
    const newSettings = {
      ...esc,
      settings,
    };

    dispatch(setIndividualAtIndex({
      index,
      settings: newSettings,
    }));
  }, [dispatch, esc, index]);

  const handleFirmwareFlash = useCallback(() => {
    onFlash(index);
  }, [onFlash, index]);

  const handleFirmwareDump = useCallback(() => {
    onFirmwareDump(index);
  }, [onFirmwareDump, index]);

  return (
    <div className="esc gui-box grey">
      <div className="gui-box-titlebar">
        <div className="spacer-box-title">
          {title}
        </div>
      </div>

      <div className="spacer-box">
        {disableCommon && commonSettingsDescriptions &&
          <SettingsHandler
            descriptions={commonSettingsDescriptions.base}
            directInput={directInput}
            disabled={!canEdit}
            onUpdate={updateCommonSettings}
            settings={commonSettings}
          />}

        {descriptions &&
          <SettingsHandler
            descriptions={descriptions.base}
            directInput={directInput}
            disabled={!canEdit}
            onUpdate={updateSettings}
            settings={settings}
          />}

        <div className="half">
          <div className="default-btn flash-btn">
            <progress
              className={progress > 0 ? 'progress' : 'hidden'}
              max="100"
              min="0"
              value={progress}
            />

            {progress === 100 &&
              <div className="progress-text">
                {t('resettingDevice')}
              </div>}

            <button
              disabled={!canFlash}
              onClick={handleFirmwareFlash}
              type="button"
            >
              {t('escButtonFlash')}
            </button>

            {enableAdvanced &&
              <button
                className="firmware-dump"
                disabled={!canFlash}
                onClick={handleFirmwareDump}
                type="button"
              >
                {t('escButtonFirmwareDump')}
              </button>}
          </div>
        </div>
      </div>
    </div>
  );
});

Esc.displayName = 'Esc';

Esc.propTypes = {
  esc: PropTypes.shape().isRequired,
  index: PropTypes.number.isRequired,
  onFirmwareDump: PropTypes.func.isRequired,
};

export default Esc;
