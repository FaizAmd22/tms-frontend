import React from "react";
import { Modal } from "antd";

interface ModalsProps {
  modalOpen: boolean;
  handleClick: () => void;
  handleCancel?: () => void;
  children?: React.ReactNode;
  footer?: React.ReactNode[];
}

const Modals: React.FC<ModalsProps> = ({
  modalOpen,
  handleClick,
  handleCancel,
  children,
  footer = "",
}) => {
  return (
    <Modal
      centered
      open={modalOpen}
      onOk={handleClick}
      footer={footer}
      onCancel={handleCancel}
    >
      {children}
    </Modal>
  );
};

export default Modals;
