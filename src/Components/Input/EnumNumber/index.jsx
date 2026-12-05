import React, {
  useCallback,
  useState,
} from 'react';
import PropTypes from 'prop-types';

import Info from '../Info';

import './style.scss';

function EnumNumber({
  name,
  value,
  disabled,
  label,
  options,
  onChange,
  inSync,
  hint,
}) {
  const [showNumber, setShowNumber] = useState(value > 0 && value < 255);
  const [selectedValue, setSelectedValue] = useState(value);
  const [numberHint, setNumberHint] = useState('numberHint');
  const [numberLabel, setNumberLabel] = useState('numberLabel');

  const onChangeHandler = useCallback((e) => {
    const value = e.target.value;

    if(value === "number") {
      setShowNumber(true);
      setSelectedValue("number");
    } else {
      setShowNumber(false);
      setSelectedValue(value);
      onChange(e);
    }
  }, [setShowNumber, onChange]);

  const Select = useCallback(() => {
    const optionElements = options.map((option) => (
      <option
        data-max={option.max || option.value}
        data-min={option.min || option.value}
        data-step={option.step || 1}
        key={option.value}
        value={option.value}
      >
        {option.label}
      </option>
    ));

    return (
      <select
        aria-label={name}
        disabled={disabled}
        name={name}
        onChange={onChangeHandler}
        value={inSync ? selectedValue : -1}
      >
        <option
          className="hidden"
          disabled
          value="-1"
        >
          ???
        </option>

        {optionElements}
      </select>
    );
  }, [options, disabled, name, inSync, onChangeHandler, selectedValue]);

  return (
    <>
      <div className="select">
        <label>
          <div className="input-wrapper">
            <Select />
          </div>

          <Info
            hint={hint}
            inSync={inSync}
            label={label}
            name={name}
          />
        </label>
      </div>

      {showNumber &&
        <div className="select">
          <label>
            <div className="input-wrapper">
              <div>
                Show number
              </div>
            </div>

            <Info
              hint={numberHint}
              inSync={inSync}
              label={numberLabel}
              name={`${name}-number`}
            />
          </label>
        </div>}
    </>
  );
}

EnumNumber.defaultProps = {
  disabled: false,
  hint: null,
  inSync: true,
  value: -1,
};
EnumNumber.propTypes = {
  disabled: PropTypes.bool,
  hint: PropTypes.string,
  inSync: PropTypes.bool,
  label: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]).isRequired,
  name: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]).isRequired,
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
  })).isRequired,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
};

export default EnumNumber;
