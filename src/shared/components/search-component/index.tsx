import { Buttons } from "@/shared/ui/button";
import { SearchLg } from "@untitledui/icons";
import { FilterLines } from "@untitledui/icons";
import { Input } from "antd";
import React from "react";

interface SearchComponentProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchComponent: React.FC<SearchComponentProps> = ({
  value,
  onChange,
  placeholder = "Search ...",
}) => {
  return (
    <div className="flex items-center gap-3 border-b border-border px-5 py-4">
      <Input
        prefix={<SearchLg className="text-muted" />}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="max-w-72 h-10.5 border border-border!"
        allowClear
      />

      <Buttons wFull={false} variant="transparent">
        <FilterLines className="w-5 h-5 text-dark-gray" />
        <span className="text-dark-gray">Filter</span>
      </Buttons>
    </div>
  );
};

export default SearchComponent;
