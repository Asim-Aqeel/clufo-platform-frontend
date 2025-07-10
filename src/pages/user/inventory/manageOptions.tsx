import React, { useEffect, useState } from "react";
import { Form, Modal, ListGroup, InputGroup, Button as BootstrapButton } from "react-bootstrap";
import { UilEdit, UilTrash } from '@iconscout/react-unicons'; // UilTimesCircle is not used directly in this component

const ManageDropdownOptionsModal = ({
    show,
    handleClose,
    title,
    itemTypeName, // e.g., "Asset Type", "Mark As Option", "Condition"
    existingItems, // The array of items (e.g., assetTypes)
    existingItemsSetter, // The setter function for the existingItems array (e.g., setAssetTypes)
    formData, // The formData object from the parent (AddInventory)
    setFormData, // The setter for formData
    formDataKey, // The key in formData that corresponds to this dropdown's selected value (e.g., 'assetType')
}) => {
    const [newItemName, setNewItemName] = useState("");
    const [validatedModal, setValidatedModal] = useState(false);
    const [editingItemId, setEditingItemId] = useState(null);
    const [editingItemName, setEditingItemName] = useState("");

    // State for the custom confirmation modal
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    // Effect to reset modal states when it closes
    useEffect(() => {
        if (!show) {
            setNewItemName("");
            setValidatedModal(false);
            setEditingItemId(null);
            setEditingItemName("");
            setShowConfirmModal(false);
            setItemToDelete(null);
        }
    }, [show]);

    // Internal handler to add a new item
    const handleAddItem = (name) => {
        const newId = name.toLowerCase().replace(/\s/g, '-');
        existingItemsSetter((prevItems) => [...prevItems, { id: newId, name: name }]);
        // Update the formData in the parent component to select the newly added item
        setFormData((prevData) => ({ ...prevData, [formDataKey]: newId }));
    };

    // Internal handler to edit an existing item
    const handleEditItem = (id, newName) => {
        existingItemsSetter((prevItems) =>
            prevItems.map((item) => (item.id === id ? { ...item, name: newName } : item))
        );
        // If the currently selected item in the form is the one being edited, ensure its ID remains selected
        if (formData[formDataKey] === id) {
            setFormData((prevData) => ({ ...prevData, [formDataKey]: id }));
        }
    };

    // Internal handler to delete an item
    const handleDeleteItem = (id) => {
        existingItemsSetter((prevItems) => prevItems.filter((item) => item.id !== id));
        // If the deleted item was selected in the form, clear the selection
        if (formData[formDataKey] === id) {
            setFormData((prevData) => ({ ...prevData, [formDataKey]: "" }));
        }
    };

    // Handles the form submission for adding or editing an item
    const handleFormSubmit = (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            event.stopPropagation();
            setValidatedModal(true);
            return;
        }

        if (editingItemId) {
            handleEditItem(editingItemId, editingItemName);
            setEditingItemId(null);
            setEditingItemName("");
        } else {
            handleAddItem(newItemName);
        }
        setNewItemName("");
        setValidatedModal(false);
    };

    // Sets the state for editing an item when the edit button is clicked
    const handleEditClick = (item) => {
        setEditingItemId(item.id);
        setEditingItemName(item.name);
        setNewItemName(item.name); // Set the input field to the current item name when editing
    };

    // Shows the custom confirmation modal before deletion
    const handleDeleteClick = (item) => {
        setItemToDelete(item);
        setShowConfirmModal(true);
    };

    // Confirms deletion and calls the internal handleDeleteItem handler
    const handleConfirmDelete = () => {
        if (itemToDelete) {
            handleDeleteItem(itemToDelete.id);
            setItemToDelete(null);
            setShowConfirmModal(false);
        }
    };

    // Cancels deletion and hides the confirmation modal
    const handleCancelDelete = () => {
        setItemToDelete(null);
        setShowConfirmModal(false);
    };

    // Cancels the current edit operation
    const handleCancelEdit = () => {
        setEditingItemId(null);
        setEditingItemName("");
        setNewItemName("");
        setValidatedModal(false);
    };

    return (
        <>
            <Modal show={show} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>{title}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form noValidate validated={validatedModal} onSubmit={handleFormSubmit}>
                        <Form.Group className="mb-3" controlId={`${itemTypeName.replace(/\s/g, '')}Name`}>
                            <Form.Label>{editingItemId ? `Edit ${itemTypeName} Name` : `New ${itemTypeName} Name`}</Form.Label>
                            <InputGroup hasValidation>
                                <Form.Control
                                    type="text"
                                    placeholder={editingItemId ? `Edit ${itemTypeName.toLowerCase()}` : `Enter new ${itemTypeName.toLowerCase()}`}
                                    value={editingItemId ? editingItemName : newItemName}
                                    onChange={(e) => editingItemId ? setEditingItemName(e.target.value) : setNewItemName(e.target.value)}
                                    required
                                />
                                <Form.Control.Feedback type="invalid">
                                    {itemTypeName} name is required.
                                </Form.Control.Feedback>
                            </InputGroup>
                        </Form.Group>
                        <div className="d-flex justify-content-end gap-2">
                            {editingItemId && (
                                <BootstrapButton variant="secondary" onClick={handleCancelEdit}>
                                    Cancel Edit
                                </BootstrapButton>
                            )}
                            <BootstrapButton variant="primary" type="submit">
                                {editingItemId ? "Save Changes" : `Add ${itemTypeName}`}
                            </BootstrapButton>
                        </div>
                    </Form>
                    {existingItems.length > 0 && (
                        <>
                            <h6 className="mt-4">Existing {itemTypeName}s:</h6>
                            <ListGroup>
                                {existingItems.map((item) => (
                                    <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center">
                                        {item.name}
                                        <div>
                                            <BootstrapButton
                                                variant="light"
                                                size="sm"
                                                className="me-2"
                                                onClick={() => handleEditClick(item)}
                                            >
                                                <UilEdit size={18} />
                                            </BootstrapButton>
                                            <BootstrapButton
                                                variant="light"
                                                size="sm"
                                                onClick={() => handleDeleteClick(item)}
                                            >
                                                <UilTrash size={18} className="text-danger" />
                                            </BootstrapButton>
                                        </div>
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        </>
                    )}
                </Modal.Body>
            </Modal>

            {/* Custom Confirmation Modal */}
            <Modal show={showConfirmModal} onHide={handleCancelDelete} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Deletion</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to delete "{itemToDelete?.name}"? This action cannot be undone.
                </Modal.Body>
                <Modal.Footer>
                    <BootstrapButton variant="secondary" onClick={handleCancelDelete}>
                        Cancel
                    </BootstrapButton>
                    <BootstrapButton variant="danger" onClick={handleConfirmDelete}>
                        Delete
                    </BootstrapButton>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default ManageDropdownOptionsModal;
