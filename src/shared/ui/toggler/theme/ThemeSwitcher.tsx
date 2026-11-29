import React from 'react';
import styles from './ThemeSwitcher.module.css';
import { Icon } from '@shared/icons';

export interface ThemeSwitcherProps {
  checked?: boolean;
  onChange: (checked: boolean) => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  checked = false,
  onChange,
}) => {
  const handleChange = () => {
    onChange(!checked);
  };

  return (
    <label className={styles.themeSwitcherLabel}>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className={styles.themeSwitcherCheckbox}
        aria-label={checked ? 'Включить тёмную тему' : 'Включить светлую тему'}
      />
      <span className={styles.themeSwitcherSlider}>
        <span className={styles.iconContainer}>
          <Icon
            name="moon"
            size={24}
            className={`${styles.icon} ${styles.moonIcon}`}
          />
          <Icon
            name="fullBrightness"
            size={24}
            className={`${styles.icon} ${styles.brightnessIcon}`}
          />
        </span>
      </span>
    </label>
  );
};
