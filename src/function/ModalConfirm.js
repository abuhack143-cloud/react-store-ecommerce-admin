import { Modal, Button } from 'react-bootstrap';

export function ModalConfirm({ show, title = "تأكيد", message, onConfirm, onCancel }) {
  return (
    <Modal show={show} onHide={onCancel} centered dir="rtl">
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>{message || "هل أنت متأكد من المتابعة؟"}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>
          إلغاء
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          موافق
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
