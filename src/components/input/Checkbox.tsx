import { Checkbox, SxProps } from '@mui/material';

export const AppCheckbox = ({
  partChecked = false,
  isChecked = false,
  sx = {},
  noMarginRight = false,
  disabled = false,
  onChange = (value) => {},
  unCheckedRed = false,
  stopPropagation = false,
}: {
  partChecked?: boolean;
  isChecked?: boolean;
  noMarginRight?: boolean;
  disabled?: boolean;
  sx?: SxProps;
  onChange?: (value: boolean) => void;
  unCheckedRed?: boolean;
  stopPropagation?: boolean;
}) => {
  return (
    <Checkbox
      sx={{ padding: 0, mr: noMarginRight ? 0 : 1, ...sx }}
      icon={unCheckedRed ? <UnCheckRedIcon /> : <CheckBoxBlankIcon />}
      disabled={disabled}
      checkedIcon={
        partChecked ? <CheckBoxPartCheckedIcon /> : <CheckBoxCheckedIcon />
      }
      checked={isChecked}
      onChange={(e) => onChange(e.target.checked)}
      onClick={(e) => stopPropagation && e.stopPropagation()}
    />
  );
};

const CheckBoxBlankIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <rect width='24' height='24' rx='4' fill='#EFEFEF' />
    <rect
      x='0.5'
      y='0.5'
      width='23'
      height='23'
      rx='3.5'
      stroke='#7F8596'
      strokeOpacity='0.3'
    />
  </svg>
);

const CheckBoxCheckedIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <rect x='0.895508' width='24' height='24' rx='4.8' fill='#336AEA' />
    <path
      d='M11.1885 16.4018C10.9485 16.4018 10.7205 16.3058 10.5525 16.1378L7.15651 12.7418C6.80851 12.3938 6.80851 11.8178 7.15651 11.4698C7.50451 11.1218 8.08051 11.1218 8.42851 11.4698L11.1885 14.2298L17.3565 8.06178C17.7045 7.71378 18.2805 7.71378 18.6285 8.06178C18.9765 8.40978 18.9765 8.98578 18.6285 9.33378L11.8245 16.1378C11.6565 16.3058 11.4285 16.4018 11.1885 16.4018Z'
      fill='#F4F4F4'
    />
  </svg>
);

const UnCheckRedIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <rect width='24' height='24' rx='4' fill='#dc1b1b' fillOpacity='0.1' />
    <rect
      x='0.5'
      y='0.5'
      width='23'
      height='23'
      rx='3.5'
      stroke='#dc1b1b'
      strokeOpacity='0.3'
    />
    <path
      d='M6 12L18 12'
      stroke='#dc1b1b'
      strokeWidth='2'
      strokeLinecap='round'
    />
  </svg>
);

const CheckBoxPartCheckedIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <rect width='24' height='24' rx='4' fill='#336AEA' fillOpacity='0.1' />
    <rect
      x='0.5'
      y='0.5'
      width='23'
      height='23'
      rx='3.5'
      stroke='#336AEA'
      strokeOpacity='0.3'
    />
    <path
      d='M6 12L18 12'
      stroke='#336AEA'
      strokeWidth='2'
      strokeLinecap='round'
    />
  </svg>
);
