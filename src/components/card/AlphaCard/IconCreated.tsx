import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import { IconButton } from '@mui/material';
import { CustomTooltip } from './CustomTooltip';

export const IconCreated = () => {
  return (
    <CustomTooltip title='Created by you'>
      <IconButton sx={{ padding: 0, marginLeft: 0.6 }}>
        <ManageAccountsIcon
          sx={{
            color: '#66aee3',
            fontSize: '15px',
          }}
        />
      </IconButton>
    </CustomTooltip>
  );
};
