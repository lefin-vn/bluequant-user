import {
  Components,
  SxProps,
  Theme,
  buttonBaseClasses,
  grid2Classes,
  inputBaseClasses,
  menuClasses,
  menuItemClasses,
  svgIconClasses,
} from '@mui/material';
import { MuiDialog } from '../overrides/Dialog';
import { MuiModal } from '../overrides/Modal';
import basePalette from './base-palette';
import baseTypography from './base-typography';

const primaryGradient = `linear-gradient(95.04deg, #00B9FF 0%, #0045DB 62.13%, #0033C7 96.98%)`;

const baseComponents: Components<Omit<Theme, 'components'>> = {
  ...MuiDialog,
  ...MuiModal,
  MuiStack: { defaultProps: { direction: 'row' } },

  MuiTableContainer: {
    styleOverrides: {
      root: ({ theme }) => ({
        ['&.app-table']: {
          boxShadow: 'none',
        } as SxProps,

        ['&.app-table thead th']: {
          border: 'none',
          boxShadow: '0px -1px 0px 0px #DCDCDC inset;',
          ...baseTypography.body2,
          // TODO
          [`${theme.breakpoints.down('sm')}`]: {} as SxProps,
        } as SxProps,

        ['&.app-table tbody th, &.app-table tbody td']: {
          border: 'none',
          ...baseTypography.body2,
          color: '#22252D',
          paddingTop: 24,
          paddingBottom: 0,
        } as SxProps,
      }),
    },
  },

  MuiToggleButtonGroup: {
    styleOverrides: {
      root: {
        ['&.app-toggle']: {
          background: '#F3F3F0',
          padding: 4,
          borderRadius: 10,
          width: '100%',
        } as SxProps,

        [`&.app-toggle .${grid2Classes.container}`]: {
          width: '100%',
        } as SxProps,

        [`&.app-toggle .${buttonBaseClasses.root}`]: {
          border: 'none',
          textTransform: 'unset',
          fontWeight: 600,
          fontSize: 14,
          lineHeight: `21px`,
          padding: 6,
          color: '#494E5B',
          width: '100%',
        } as SxProps,

        [`&.app-toggle .${buttonBaseClasses.root}.Mui-selected`]: {
          background: '#fcfcfa',
          borderRadius: 8,
        } as SxProps,
      },
    },
  },

  MuiSelect: {
    defaultProps: {
      type: 'select',
      MenuProps: { disableScrollLock: true, className: 'app-select' },
    },
    styleOverrides: {
      root: {
        [`& .${inputBaseClasses.input}`]: {
          border: 'none',
          padding: '9.5px 14px',
        } as SxProps,
        '& fieldset': {
          border: 'solid 1px #E2E8F0',
        },
      },
    },
  },

  MuiInputBase: {
    styleOverrides: {
      root: {
        width: '100%',
        padding: 0,
        ...baseTypography.body2,
        ['& textarea']: {
          paddingTop: 6,
        } as SxProps,
        [`&.input-adornment`]: {
          backgroundColor: '#F4F4F4',
          borderRadius: 8,
          border: 'solid 1px #E2E8F0',
          padding: '0px 12px',
        },
        [`&.input-adornment .${inputBaseClasses.input}`]: {
          border: 'none',
          padding: 0,
        },
      },
      input: {
        borderRadius: 8,
        padding: '0px 12px 0 12px',
        background: '#F4F4F4',
        width: '100%',
        border: 'solid 1px #E2E8F0',
        height: 36,
        '&::placeholder': {
          opacity: 1,
          color: basePalette.neutral[400],
        },
      },
    },
  },

  MuiTextField: {
    styleOverrides: {
      root: {
        '&.app-input-date': {
          [`& .${inputBaseClasses.root}`]: {
            border: 'solid 1px #E2E8F0',
            borderRadius: 8,
            background: '#f4f4f4',
            height: 36,
          },
          [`& .${inputBaseClasses.input}`]: {
            padding: 0,
            border: 'none',
            paddingLeft: 12,
          },
          [`& .${svgIconClasses.root}`]: {
            fontSize: 18,
          },
          '& fieldset': {
            border: 'none',
          },
        } as SxProps,
      },
    },
  },

  MuiPopover: {
    styleOverrides: {
      root: {
        // set popover select, modal container < index Header
        zIndex: 9,
        [`&.over-header`]: {
          zIndex: 1300,
        } as SxProps,

        [`&.app-select .${menuClasses.paper}`]: {
          borderRadius: 12,
        },

        [`&.app-select .${menuClasses.paper} .Mui-selected`]: {
          backgroundColor: 'unset',
          color: basePalette.mainColor,
        },

        [`&.app-select .${menuItemClasses.root}`]: {
          padding: `13px 20px`,
          ...baseTypography.body2Semi,
        },
      },
    },
  },
  MuiAvatar: {
    styleOverrides: {
      root: {
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: 0,
      },
    },
  },
  MuiButton: {
    defaultProps: {
      disableRipple: true,
    },
    styleOverrides: {
      root: {
        position: 'relative',
        borderRadius: 8,
        height: 40,
        textTransform: 'unset',
        ...baseTypography.body2Semi,

        '&:hover': { opacity: '0.8' },
      },

      contained: {
        '&.custom:not(.Mui-disabled)': {
          backgroundImage:
            'linear-gradient(to right, #00B9FF, #0045DB, #0033C7)',
          color: '#FFFFFF',
          borderRadius: 8,
          boxShadow: 'none',

          '&:hover': { opacity: '0.75' },
        } as SxProps,
      },
      outlined: {
        border: '1px solid #7F85964D',
        padding: 16,
        color: '#22252D',
        '&:hover': {
          border: '1px solid #7F85964D',
        } as SxProps,

        '&.custom:not(.Mui-disabled)': {
          background: primaryGradient,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
          zIndex: 0,
          '&:before': {
            content: '""',
            position: 'absolute',
            zIndex: -1,
            inset: 0,
            border: '1px solid transparent',
            borderRadius: 8,
            background: 'inherit',
            backgroundOrigin: 'border-box',
            backgroundClip: 'border-box',
            WebkitMask:
              'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            WebkitMaskRepeat: 'no-repeat',
          } as SxProps,
        },
      },

      // sizeSmall: {
      //   padding: '6px 16px',
      // },
      // sizeMedium: {
      //   padding: '8px 20px',
      // },
      // sizeLarge: {
      //   padding: '11px 24px',
      // },
      // textSizeSmall: {
      //   padding: '7px 12px',
      // },
      // textSizeMedium: {
      //   padding: '9px 16px',
      // },
      // textSizeLarge: {
      //   padding: '12px 16px',
      // },
    },
  },
  // MuiCard: {
  //   styleOverrides: {
  //     root: {
  //       borderRadius: 20,
  //       [`&.${paperClasses.elevation1}`]: {
  //         boxShadow:
  //           '0px 5px 22px rgba(0, 0, 0, 0.04), 0px 0px 0px 0.5px rgba(0, 0, 0, 0.03)',
  //       },
  //     },
  //   },
  // },
  // MuiCardContent: {
  //   styleOverrides: {
  //     root: {
  //       padding: '32px 24px',
  //       '&:last-child': {
  //         paddingBottom: '32px',
  //       },
  //     },
  //   },
  // },
  // MuiCardHeader: {
  //   defaultProps: {
  //     titleTypographyProps: {
  //       variant: 'h6',
  //     },
  //     subheaderTypographyProps: {
  //       variant: 'body2',
  //     },
  //   },
  //   styleOverrides: {
  //     root: {
  //       padding: '32px 24px 16px',
  //     },
  //   },
  // },
  // MuiCssBaseline: {
  //   styleOverrides: {
  //     '*': {
  //       boxSizing: 'border-box',
  //     },
  //     html: {
  //       MozOsxFontSmoothing: 'grayscale',
  //       WebkitFontSmoothing: 'antialiased',
  //       display: 'flex',
  //       flexDirection: 'column',
  //       minHeight: '100%',
  //       width: '100%',
  //     },
  //     body: {
  //       display: 'flex',
  //       flex: '1 1 auto',
  //       flexDirection: 'column',
  //       minHeight: '100%',
  //       width: '100%',
  //     },
  //     '#__next': {
  //       display: 'flex',
  //       flex: '1 1 auto',
  //       flexDirection: 'column',
  //       height: '100%',
  //       width: '100%',
  //     },
  //     '#nprogress': {
  //       pointerEvents: 'none',
  //     },
  //     '#nprogress .bar': {
  //       backgroundColor: basePalette.primary.main,
  //       height: 3,
  //       left: 0,
  //       position: 'fixed',
  //       top: 0,
  //       width: '100%',
  //       zIndex: 2000,
  //     },
  //   },
  // },

  // MuiInput: {
  //   styleOverrides: {
  //     input: {
  //       fontSize: 14,
  //       fontWeight: 500,
  //       lineHeight: '24px',
  //       '&::placeholder': {
  //         color: basePalette.text.primary,
  //       },
  //     },
  //   },
  // },
  // MuiFilledInput: {
  //   styleOverrides: {
  //     root: {
  //       backgroundColor: 'transparent',
  //       borderRadius: 8,
  //       borderStyle: 'solid',
  //       borderWidth: 1,
  //       overflow: 'hidden',
  //       transition: muiTheme.transitions.create(['border-color', 'box-shadow']),
  //       '&:hover': {
  //         backgroundColor: basePalette.action.hover,
  //       },
  //       '&:before': {
  //         display: 'none',
  //       },
  //       '&:after': {
  //         display: 'none',
  //       },
  //       [`&.${filledInputClasses.disabled}`]: {
  //         backgroundColor: 'transparent',
  //       },
  //       [`&.${filledInputClasses.focused}`]: {
  //         backgroundColor: 'transparent',
  //         borderColor: basePalette.primary.main,
  //         boxShadow: `${basePalette.primary.main} 0 0 0 2px`,
  //       },
  //       [`&.${filledInputClasses.error}`]: {
  //         borderColor: basePalette.error.main,
  //         boxShadow: `${basePalette.error.main} 0 0 0 2px`,
  //       },
  //     },
  //     input: {
  //       fontSize: 14,
  //       fontWeight: 500,
  //       lineHeight: '24px',
  //     },
  //   },
  // },
  // MuiOutlinedInput: {
  //   styleOverrides: {
  //     root: {
  //       '&:hover': {
  //         backgroundColor: basePalette.action.hover,
  //         [`& .${outlinedInputClasses.notchedOutline}`]: {
  //           // borderColor: basePalette.neutral[200],
  //         },
  //       },
  //       [`&.${outlinedInputClasses.focused}`]: {
  //         backgroundColor: 'transparent',
  //         [`& .${outlinedInputClasses.notchedOutline}`]: {
  //           borderColor: basePalette.primary.main,
  //           boxShadow: `${basePalette.primary.main} 0 0 0 2px`,
  //         },
  //       },
  //       [`&.${filledInputClasses.error}`]: {
  //         [`& .${outlinedInputClasses.notchedOutline}`]: {
  //           borderColor: basePalette.error.main,
  //           boxShadow: `${basePalette.error.main} 0 0 0 2px`,
  //         },
  //       },
  //     },
  //     input: {
  //       fontSize: 14,
  //       fontWeight: 500,
  //       lineHeight: '24px',
  //     },
  //     notchedOutline: {
  //       // borderColor: basePalette.neutral[200],
  //       transition: muiTheme.transitions.create(['border-color', 'box-shadow']),
  //     },
  //   },
  // },
  // MuiFormLabel: {
  //   styleOverrides: {
  //     root: {
  //       fontSize: 14,
  //       fontWeight: 500,
  //       [`&.${inputLabelClasses.filled}`]: {
  //         transform: 'translate(12px, 18px) scale(1)',
  //       },
  //       [`&.${inputLabelClasses.shrink}`]: {
  //         [`&.${inputLabelClasses.standard}`]: {
  //           transform: 'translate(0, -1.5px) scale(0.85)',
  //         },
  //         [`&.${inputLabelClasses.filled}`]: {
  //           transform: 'translate(12px, 6px) scale(0.85)',
  //         },
  //         [`&.${inputLabelClasses.outlined}`]: {
  //           transform: 'translate(14px, -9px) scale(0.85)',
  //         },
  //       },
  //       [`& .${inputLabelClasses.asterisk}`]: {
  //         color: 'red',
  //       },
  //     },
  //   },
  // },
  // MuiTab: {
  //   styleOverrides: {
  //     root: {
  //       fontSize: 14,
  //       fontWeight: 500,
  //       lineHeight: 1.71,
  //       minWidth: 'auto',
  //       paddingLeft: 0,
  //       paddingRight: 0,
  //       textTransform: 'none',
  //       '& + &': {
  //         marginLeft: 24,
  //       },
  //     },
  //   },
  // },
  // MuiTableCell: {
  //   styleOverrides: {
  //     root: {
  //       borderBottomColor: basePalette.divider,
  //       padding: '15px 16px',
  //     },
  //   },
  // },
  // MuiTableHead: {
  //   styleOverrides: {
  //     root: {
  //       borderBottom: 'none',
  //       [`& .${tableCellClasses.root}`]: {
  //         borderBottom: 'none',
  //         // backgroundColor: basePalette.neutral[50],
  //         // color: basePalette.neutral[700],
  //         fontSize: 12,
  //         fontWeight: 600,
  //         lineHeight: 1,
  //         letterSpacing: 0.5,
  //         textTransform: 'uppercase',
  //       },
  //       [`& .${tableCellClasses.paddingCheckbox}`]: {
  //         paddingTop: 4,
  //         paddingBottom: 4,
  //       },
  //     },
  //   },
  // },
  // MuiTextField: {
  //   defaultProps: {
  //     variant: 'filled',
  //   },
  // },
};

export default baseComponents;
