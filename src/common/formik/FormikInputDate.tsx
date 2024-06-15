import { TextFieldProps } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker, DatePickerProps } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { FormikContextType } from 'formik';

export type IFormikInputDate = DatePickerProps<any> & {
  name: string;
  placeholder?: string;
  formik: FormikContextType<any>;
  endAdornmentIcon?: boolean;
  required?: boolean;
};

export const FormikInputDate = ({
  formik,
  required = false,
  ...props
}: IFormikInputDate) => {
  const touch = formik.touched[props.name as string];
  const error = formik.errors[props.name as string];
  let value = formik.values[props.name as string];
  value = value ? dayjs(value) : undefined;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        onChange={(value) =>
          formik.setFieldValue(props.name, value.toISOString())
        }
        value={value}
        className='app-input-date'
        format='DD/MM/YYYY'
        slotProps={{
          textField: {
            error: !!(touch && error),
            helperText: touch ? error : '',
            onBlur: formik.handleBlur,
            name: props.name,
            required,
            placeholder: props.placeholder,
            value: value,
            // Don't use it currently
            // InputProps: {
            //   endAdornment: endAdornmentIcon && (
            //     <SvgIcon>
            //       <CalendarSvg />
            //     </SvgIcon>
            //   ),
            // },
          } as TextFieldProps,
        }}
        {...props}
      />
    </LocalizationProvider>
  );
};
