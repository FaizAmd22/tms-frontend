import { LoadingOutlined } from "@ant-design/icons";
import { Button, Spin } from "antd";
import React from "react";

interface ButtonsProps {
  children: React.ReactNode;
  wFull?: boolean | string;
  handleClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  isBold?: boolean;
  variant: "primary" | "transparent";
}

export const Buttons: React.FC<ButtonsProps> = ({
  children,
  wFull = true,
  handleClick,
  loading = false,
  disabled = false,
  variant = "primary",
  isBold = false,
}) => {
  return (
    <Button
      onClick={handleClick}
      className="h-11 rounded-lg"
      disabled={disabled}
      style={{
        backgroundColor:
          variant === "primary" ? "var(--color-primary)" : "transparent",
        borderColor:
          variant === "primary"
            ? "var(--color-primary)"
            : "var(--color-border)",
        color: variant === "primary" ? "white" : "var(--color-dark-gray)",
        fontWeight: isBold ? 600 : "normal",
        width: wFull === true ? "100%" : wFull === false ? "auto" : wFull,
        padding: "20px 24px",
      }}
    >
      {loading ? (
        <Spin
          indicator={
            <LoadingOutlined
              style={{
                fontSize: "18px",
                color: "var(--color-primary)",
              }}
              spin
            />
          }
        />
      ) : (
        children
      )}
    </Button>
  );
};
