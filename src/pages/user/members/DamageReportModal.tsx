import React, { useState, useCallback } from 'react';
import { Modal, Card, Button, Image, Form } from 'react-bootstrap';
import { useDropzone } from 'react-dropzone';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: any;
    item: any;
}

const DamageReportModal: React.FC<Props> = ({ isOpen, onClose, onSubmit, item }) => {
    if (!item) return null;

    const [textOnly, setTextOnly] = useState(false);
    const [description, setDescription] = useState('');
    const [severity, setSeverity] = useState('');
    const [file, setFile] = useState<File | undefined>(undefined);
    const [preview, setPreview] = useState<string | undefined>(undefined); // State for image preview

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            const selectedFile = acceptedFiles[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile)); // Create object URL for preview
        } else {
            setFile(undefined);
            setPreview(undefined);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.png', '.jpg', '.gif'],
        },
        multiple: false,
        disabled: textOnly,
    });

    // Clean up object URL when component unmounts or file changes
    React.useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const formatDate = (dateString?: string) =>
        dateString
            ? new Date(dateString).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
            : 'N/A';


    return (
        <Modal show={isOpen} onHide={onClose} centered size="lg">
            <Card className="shadow-lg p-4" style={{ borderRadius: 15 }}>
                <Card.Body>
                    <Card.Title className="fs-5 fw-bold mb-4">Damage Report</Card.Title>
                    <div className="d-flex mb-3">
                        <Image src={item?.data?.imageUrl || 'https://placehold.co/60x60'} alt={item?.data?.itemName} rounded style={{ width: 60, height: 60 }} />
                        <div className="ms-3">
                            <h6 className="mb-0">{item?.data?.itemName}</h6>
                            <small>Asset ID: {item?.data?.productNumber ?? "N/A"}</small><br />
                            <small>Assigned: {formatDate(item?.assignedDate)}</small>
                        </div>
                    </div>

                    <Form.Check
                        type="checkbox"
                        label="Text"
                        checked={textOnly}
                        onChange={(e) => {
                            //   setTextOnly(e.target.checked);
                            //   if (e.target.checked) {
                            //     setFile(undefined);
                            //     setPreview(undefined);
                            //   }
                        }}
                        className="mb-3"
                    />

                    <Form.Group className="mb-3">
                        <Form.Control
                            as="textarea"
                            rows={4}
                            placeholder="Describe damage in details"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            disabled={textOnly}
                        />
                    </Form.Group>

                    {/* Dropzone Area */}
                    <Form.Group className="mb-3">
                        <div
                            {...getRootProps()}
                            className={`border rounded p-3 text-center d-flex flex-column justify-content-center align-items-center
                ${isDragActive ? 'border-primary bg-light' : 'border-secondary'}
                ${textOnly ? 'bg-light text-muted' : ''}`}
                            style={{ height: 120, cursor: textOnly ? 'not-allowed' : 'pointer', position: 'relative' }}
                        >
                            <input {...getInputProps()} />

                            {/* Conditionally render the cancel button */}
                            {file && !textOnly && (
                                <Button
                                    onClick={(e) => {
                                        e.stopPropagation(); // Prevent dropzone click event
                                        setFile(undefined);
                                        setPreview(undefined);
                                    }}
                                    className="btn-close"
                                    aria-label="Remove image"
                                    style={{
                                        position: 'absolute',
                                        top: '5px',
                                        right: '5px',
                                        backgroundColor: 'rgba(0, 0, 0, 0.6)',
                                        borderRadius: '50%',
                                        width: '24px',
                                        height: '24px',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        fontSize: '0.75rem',
                                        color: 'white',
                                        padding: 0,
                                        opacity: 1,
                                        zIndex: 10 // Ensure it's above other content
                                    }}
                                />
                            )}

                            {preview && !textOnly ? (
                                <Image src={preview} alt="Preview" fluid style={{ maxHeight: '100px', maxWidth: '100%' }} />
                            ) : textOnly ? (
                                <p className="m-0">Photo upload disabled (Text only selected)</p>
                            ) : (
                                <>
                                    <p className="m-0">
                                        {isDragActive
                                            ? 'Drop the image here ...'
                                            : 'Drag & drop photo evidence here, or click to select file'}
                                    </p>
                                    {file && <p className="m-0 text-muted">File: {file.name}</p>}
                                    {!file && <u className="mt-1">Upload Photo Evidence</u>}
                                </>
                            )}
                        </div>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Select value={severity} onChange={(e) => setSeverity(e.target.value)}>
                            <option value="">Damage Severity</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </Form.Select>
                    </Form.Group>

                    <div className="p-3 mb-3" style={{ backgroundColor: '#e9ecef' }}>
                        <small>
                            <strong>What happens next?</strong><br />
                            • Item will be marked as "Pending Damage Review"<br />
                            • Admin will review your report within 24 hours<br />
                            • You'll receive a notification about next steps
                        </small>
                    </div>

                    <Button
                        className="w-100 py-2 fw-semibold"
                        style={{ backgroundColor: '#6f42c1', borderRadius: 8 }}
                        disabled={!severity || (textOnly && !description) || (!textOnly && (!description || !file))}
                        onClick={() => onSubmit({
                            textOnlyCheck: textOnly,
                            comments: description,
                            severity,
                            file,
                            reqType: "Damage"
                        })}
                    >
                        Confirm Report
                    </Button>
                </Card.Body>
            </Card>
        </Modal>
    );
};

export default DamageReportModal;