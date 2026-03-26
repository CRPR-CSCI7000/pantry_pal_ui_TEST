/** @module ScanItemModal */

import { useDispatch } from "react-redux";

import { Modal } from "@CRPR-CSCI7000/ui-library";

import { toggleModal } from "../../redux/actions/modalActions";
import BarcodeScanner from "./BarcodeScanner";

const ScanItemModal = () => {
  const dispatch = useDispatch();

  const handleClose = (modal_id) => {
    dispatch(toggleModal(modal_id));
  };

  return (
    <Modal
      modal_id="scanItemModal"
      title="Scan Item"
      buttons={[
        {
          text: "Close",
          variant: "contained",
          onClick: () => handleClose("scanItemModal"),
        },
      ]}
    >
      <BarcodeScanner />
    </Modal>
  );
};

export default ScanItemModal;
