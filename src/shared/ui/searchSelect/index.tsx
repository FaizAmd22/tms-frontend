/* eslint-disable @typescript-eslint/no-explicit-any */
import type { JSX } from "react";
import React, { forwardRef, useMemo } from "react";
import { Select } from "antd";
import type { SelectProps } from "antd";

type OptionValue = string | number;

export type OptionItem<V extends OptionValue = string> = {
  label?: React.ReactNode;
  value: V;
  code?: V;
  name?: V;
  disabled?: boolean;
};

export type SearchSelectProps<V extends OptionValue = string> = Omit<
  SelectProps<V>,
  "options" | "showSearch" | "optionFilterProp" | "filterSort"
> & {
  options: OptionItem<V>[];
  width?: number | string;
  handleChange?: (option: OptionItem<V>) => void;
  customFilterSort?: SelectProps<V>["filterSort"];
};

function InnerSearchSelect<V extends OptionValue = OptionValue>(
  props: SearchSelectProps<V>,
  ref: React.Ref<any>
) {
  const {
    options,
    width = 200,
    placeholder = "Search to Select",
    allowClear = true,
    disabled,
    defaultValue,
    handleChange,
    loading,
    mode,
    className,
    customFilterSort,
    onChange,
    ...rest
  } = props;

  const filterSort = useMemo<SelectProps<V>["filterSort"]>(() => {
    if (customFilterSort) return customFilterSort;
    return (a, b) =>
      String(a?.label ?? "")
        .toLowerCase()
        .localeCompare(String(b?.label ?? "").toLowerCase());
  }, [customFilterSort]);

  const handleSelectChange: SelectProps<V>["onChange"] = (value, option) => {
    onChange?.(value, option);
    if (handleChange && !Array.isArray(value)) {
      const selectedOption = options.find((opt) => opt.value === value);
      if (selectedOption) handleChange(selectedOption);
    }
  };

  return (
    <Select<V>
      labelInValue={false}
      ref={ref}
      showSearch
      defaultValue={defaultValue}
      style={{ width }}
      placeholder={placeholder}
      allowClear={allowClear}
      disabled={disabled}
      loading={loading}
      mode={mode}
      className={className}
      rootClassName="tx-select"
      optionFilterProp="label"
      filterSort={filterSort}
      onChange={handleSelectChange}
      options={options as any}
      {...rest}
    />
  );
}

const SearchSelect = forwardRef(InnerSearchSelect) as <
  V extends OptionValue = OptionValue,
>(
  props: SearchSelectProps<V> & { ref?: React.Ref<any> }
) => JSX.Element;

export default SearchSelect;
