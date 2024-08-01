import { FormikInputField } from '@/components/formik/FormikInputField';
import { IThemeCustom } from '@/sections/theme/theme';
import {
  Box,
  FormHelperText,
  Grid,
  GridProps,
  InputBase,
  Stack,
  styled,
  Typography,
} from '@mui/material';
import { FormikProps } from 'formik';

type FormikInputFieldProps = {
  name: string;
  type?: string;
  placeholder?: string;
  inputField?: any;
  inputProps?: any;
  handleOnChange?: (e: any) => void;
  label: string;
  gridItemProps?: GridProps;
};
type FormProps = {
  formik: FormikProps<any>;
  formFields: FormikInputFieldProps[];
  isGridContainer?: boolean;
  gridContainerProps?: GridProps;
};

const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginBottom: 6,
  display: 'block',
})) as typeof Typography;

export const FormGroup = ({
  formik,
  formFields,
  isGridContainer,
  gridContainerProps,
}: FormProps) => {
  const content = formFields.map((field) => (
    <Grid item xs={12} key={field.name} {...field.gridItemProps}>
      <Box>
        <FilterLabel component='label'>{field.label}</FilterLabel>
        <Stack spacing={1}>
          <FormikInputField
            name={field.name}
            type={field.type || 'text'}
            placeholder={field.placeholder || field.label}
            formik={formik}
            onChange={field.handleOnChange || formik.handleChange}
            inputField={field.inputField || InputBase}
            {...field.inputProps}
          />
        </Stack>
        {formik.touched[field.name] && formik.errors[field.name] && (
          <FormHelperText error id={`helper-text-${field.name}`}>
            {String(formik.errors[field.name])}
          </FormHelperText>
        )}
      </Box>
    </Grid>
  ));

  return isGridContainer ? (
    <Grid item>
      <Grid container {...gridContainerProps}>
        {content}
      </Grid>
    </Grid>
  ) : (
    <>{content}</>
  );
};
