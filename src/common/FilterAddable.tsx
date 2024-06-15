'use client';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  SelectChangeEvent,
  Stack,
} from '@mui/material';
import { FC, useState } from 'react';

type FilterAddableOptions = { label: string; value: string };
type ChangeData = { key: string; value: string };

const TIME_OPTIONS: FilterAddableOptions[] = [
  {
    label: 'Since DOB',
    value: 'since_dob',
  },
  {
    label: '1w',
    value: '1w',
  },
  {
    label: '1m',
    value: '1m',
  },
  {
    label: '3m',
    value: '3m',
  },
  {
    label: '1y',
    value: '1y',
  },
];

type IFilterAddableRow = {
  fromValue?: string;
  toValue?: string;
  typeValue?: string;
  onChange?: (data: ChangeData) => void;
  onRemove?: () => void;
  selectedTypes?: any;
  sort?: any;
};

const DEFAULT_ROW_DATA: IFilterAddableRow = {
  fromValue: '',
  toValue: '',
  typeValue: '',
};

const FilterAddableRow: FC<IFilterAddableRow> = ({
  fromValue,
  toValue,
  typeValue,
  selectedTypes,
  onChange = () => {},
  onRemove = () => {},
}: IFilterAddableRow) => {
  const onTypeChange = (event: SelectChangeEvent) => {
    onChange({ key: 'typeValue', value: event.target.value as string });
  };

  const onFromChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ key: 'fromValue', value: event.target.value as string });
  };

  const onToChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ key: 'toValue', value: event.target.value as string });
  };

  return (
    <Stack spacing={1} alignItems='center'>
      <FormControl fullWidth>
        <InputLabel>Type</InputLabel>
        <Select value={typeValue} label='Type' onChange={onTypeChange}>
          <MenuItem disabled={true} value=''></MenuItem>
          {TIME_OPTIONS.map((item, index) => (
            <MenuItem
              key={index}
              disabled={selectedTypes[item.value]}
              value={item.value}
            >
              {item.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl fullWidth>
        <InputLabel htmlFor='outlined-adornment-amount'>From</InputLabel>
        <OutlinedInput
          value={fromValue}
          type='number'
          onChange={onFromChange}
          startAdornment={<InputAdornment position='start'>%</InputAdornment>}
          label='From'
        />
      </FormControl>
      <FormControl fullWidth>
        <InputLabel htmlFor='outlined-adornment-amount'>To</InputLabel>
        <OutlinedInput
          value={toValue}
          type='number'
          onChange={onToChange}
          startAdornment={<InputAdornment position='start'>%</InputAdornment>}
          label='To'
        />
      </FormControl>
      <IconButton
        onClick={onRemove}
        color='error'
        aria-label='Remove filter row'
      >
        <RemoveIcon />
      </IconButton>
    </Stack>
  );
};

export const FilterAddable = () => {
  const [filterRowsData, setFilterRowsData] = useState<IFilterAddableRow[]>([
    DEFAULT_ROW_DATA,
  ]);

  const [selectedTypes, setSelectedTypes] = useState<any>({});
  const isCanAddNewRow = filterRowsData.length < TIME_OPTIONS.length;

  const addNewRow = () => {
    setFilterRowsData((oldData) => [...oldData, DEFAULT_ROW_DATA]);
  };

  const sortRowsData = (a: IFilterAddableRow, b: IFilterAddableRow) => {
    if (!a.sort) return 1;
    return a.sort > b.sort ? 1 : -1;
  };

  const onChange = (indexChange: number) => (data: ChangeData) => {
    // handle mapping change item index
    const newFilterRowsData = filterRowsData.map((item, index) => {
      if (index === indexChange) {
        if (data.key === 'typeValue') {
          const findIndex = TIME_OPTIONS.findIndex(
            (item) => item.value === data.value
          );
          return { ...item, [data.key]: data.value, sort: findIndex + 1 };
        }
        return { ...item, [data.key]: data.value };
      }
      return item;
    });

    // handle mask when change typeValue
    if (data.key === 'typeValue') {
      const indexTypeValue = filterRowsData[indexChange]?.typeValue || '';
      setSelectedTypes({
        ...selectedTypes,
        [data.value]: true,
        [indexTypeValue]: false,
      });
    }

    setFilterRowsData(newFilterRowsData.sort(sortRowsData));
  };

  const onRemoveRow = (rowIndex: number) => () => {
    setSelectedTypes({
      ...selectedTypes,
      [filterRowsData[rowIndex]?.typeValue as string]: false,
    });
    setFilterRowsData(
      filterRowsData.filter((item, index) => rowIndex != index)
    );
  };

  return (
    <Stack direction='column' sx={{ mt: 3 }} spacing={2}>
      {filterRowsData.map((props, index) => (
        <FilterAddableRow
          key={index}
          {...props}
          selectedTypes={selectedTypes}
          onChange={onChange(index)}
          onRemove={onRemoveRow(index)}
        />
      ))}
      {isCanAddNewRow && (
        <Button onClick={addNewRow} variant='outlined' startIcon={<AddIcon />}>
          Add new
        </Button>
      )}
    </Stack>
  );
};
