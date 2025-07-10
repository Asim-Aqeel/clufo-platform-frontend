// src/components/modals/AssignInventoryModal.tsx

import React, { useState, useEffect } from 'react';
import { Button, Modal, Form, Card, Dropdown, Row, Col } from 'react-bootstrap';
import toast from 'react-hot-toast';
import { apiCall } from 'helpers/api';

export type InventoryItem = {
    _id: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
    data: {
        itemName: string;
        quantity: string;
        condition: string;
        status: string;
        assetType: string;
        group: string;
        category: string;
        loanOption: string;
        sponsoredItem: string;
        sponsorName: string;
        sponsorObligation: string;
        receiptConfirmationRequired: string;
        signatureRequired: string;
        itemValue: string;
        serialNumber: string;
        productNumber: string;
        color: string;
        purchaseDate: string;
        remarks: string;
        subItems: string;
        goalkeeperKits: string;
        imageUrl?: string;
    };
};

export type User = {
    _id: string;
    userId: string;
    data: {
        firstName: string;
        lastName: string;
        email: string;
        imageUrl?: string;
    };
    name: string;
    avatarUrl: string;
};

export type Team = {
    _id: string;
    data: {
        teamName: string;
        publicDisplayName: string;
        ageRange: number[];
    };
    name: string;
};

interface AssignInventoryModalProps {
    show: boolean;
    onClose: () => void;
    selectedItems: InventoryItem[];
    onAssignmentSuccess?: () => void;
}

const AssignInventoryModal: React.FC<AssignInventoryModalProps> = ({ show, onClose, selectedItems, onAssignmentSuccess }) => {
    const [assignmentType, setAssignmentType] = useState<'User' | 'Team'>('User');
    const [assignToUser, setAssignToUser] = useState<User | null>(null);
    const [assignToTeam, setAssignToTeam] = useState<Team | null>(null);
    const [confirmationRequest, setConfirmationRequest] = useState('');
    const [expectedReturnDate, setExpectedReturnDate] = useState<string>('');
    const [remarks, setRemarks] = useState('');

    const [users, setUsers] = useState<User[]>([]);
    const [teams, setTeams] = useState<Team[]>([]);

    const [searchTerm, setSearchTerm] = useState('');
    const [loadingUsers, setLoadingUsers] = useState(false);
    const [loadingTeams, setLoadingTeams] = useState(false);
    const [isAssigning, setIsAssigning] = useState(false);

    useEffect(() => {
        if (show) {
            setAssignmentType('User');
            setAssignToUser(null);
            setAssignToTeam(null);
            setConfirmationRequest('');
            setExpectedReturnDate('');
            setRemarks('');
            setSearchTerm('');
            fetchUsers();
            // fetchTeams();
        }
    }, [show]);

    const fetchUsers = async () => {
        setLoadingUsers(true);
        try {
            const result = await apiCall('/api/club/member', { method: 'GET' });
            const fetchedUsers: User[] = (result.data || []).map((member: any) => ({
                _id: member._id,
                userId: member.userId,
                data: member.data,
                name: `${member.data.firstName || ''} ${member.data.lastName || ''}`.trim(),
                avatarUrl: member.data.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(`${member.data.firstName || ''} ${member.data.lastName || ''}`.trim() || 'Unknown')}&background=random&color=fff&size=25`
            }));
            setUsers(fetchedUsers);
        } catch (error) {
            toast.error('Failed to fetch users.');
            console.error('Error fetching users:', error);
            setUsers([]);
        } finally {
            setLoadingUsers(false);
        }
    };

    const fetchTeams = async () => {
        setLoadingTeams(true);
        try {
            const result = await apiCall('/api/club/team', { method: 'GET' });
            const fetchedTeams: Team[] = (result.data || []).map((team: any) => ({
                _id: team._id,
                data: team.data,
                name: team.data.teamName,
            }));
            setTeams(fetchedTeams);
        } catch (error) {
            toast.error('Failed to fetch teams.');
            console.error('Error fetching teams:', error);
            setTeams([]);
        } finally {
            setLoadingTeams(false);
        }
    };

    const handleAssign = async () => {
        let assigneeId: string | null = null;
        let assignmentKey: 'userId' | 'teamId';

        if (assignmentType === 'User') {
            if (!assignToUser) {
                toast.error('Please select a user to assign to.');
                return;
            }
            assigneeId = assignToUser._id;
            assignmentKey = 'userId';
        } else { // assignmentType === 'Team'
            if (!assignToTeam) {
                toast.error('Please select a team to assign to.');
                return;
            }
            assigneeId = assignToTeam._id;
            assignmentKey = 'teamId';
        }

        if (selectedItems.length === 0) {
            toast.error('No items selected for assignment.');
            return;
        }

        setIsAssigning(true);
        const assignmentDetails = {
            [assignmentKey]: assigneeId,
            assignmentTo: assignmentType.toLowerCase(),
            inventoryIds: selectedItems.map(item => item._id),
            // confirmationRequest,
            expectedReturnDate: expectedReturnDate || undefined,
            remarks,
        };

        try {
            await apiCall('/api/club/inventory/assign', {
                method: 'POST',
                body: assignmentDetails,
            });
            toast.success('Inventory assigned successfully!');
            onClose();
            // if (onAssignmentSuccess) {
                onAssignmentSuccess();
            // }
        } catch (err: any) {
            toast.error(err.message || 'Failed to assign inventory.');
            console.error('Error assigning inventory:', err);
        } finally {
            setIsAssigning(false);
        }
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredTeams = teams.filter(team =>
        team.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Modal show={show} onHide={onClose} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>Assign Inventory</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <h5 className="mb-3">Item Details ({selectedItems.length} selected)</h5>
                <div className="mb-4" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                    {selectedItems.map(item => (
                        <Card key={item._id} className="mb-2 p-2 d-flex flex-row align-items-center shadow-sm">
                          <img
                                src={item.data.imageUrl}
                                alt={item.data.itemName} // Use item.data.itemName
                                width={50}
                                height={50}
                                className="me-3 rounded "
                                style={{ objectFit: 'cover' }}
                            />
                            <div>
                                <h6 className="mb-0">{item.data.itemName}</h6>
                                <p className="mb-0 text-muted" style={{ fontSize: '0.85em' }}>
                                    Serial: {item.data.serialNumber || item._id}
                                </p>
                            </div>
                            <span className={`badge ms-auto ${item.data.status === 'Available' ? 'bg-success' : 'bg-warning'}`}>
                                {item.data.status}
                            </span>
                        </Card>
                    ))}
                </div>

                <h5 className="mt-4 mb-3">Assignment Details</h5>

                {/* Assignment Type and Assign to fields side-by-side */}
                <Row className="mb-3">
                    <Col md={4}>
                        <Form.Group controlId="assignmentType">
                            <Form.Label>Assignment Type</Form.Label>
                            <Form.Select
                                value={assignmentType}
                                onChange={(e) => {
                                    setAssignmentType(e.target.value as 'User' | 'Team');
                                    setAssignToUser(null);
                                    setAssignToTeam(null);
                                    setSearchTerm('');
                                }}
                            >
                                <option value="User">User</option>
                                {/* <option value="Team">Team</option> */}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={8}>
                        <Form.Group controlId="assignTo">
                            <Form.Label>Assign to {assignmentType}</Form.Label>
                            <Dropdown>
                                <Dropdown.Toggle as={Button} variant="outline-secondary" className="w-100 text-start d-flex align-items-center justify-content-between pe-3">
                                    {assignmentType === 'User' ? (
                                        assignToUser ? (
                                            <>
                                                <img
                                                    src={assignToUser.avatarUrl}
                                                    alt={assignToUser.name}
                                                    className="rounded-circle me-2"
                                                    width={25}
                                                    height={25}
                                                />
                                                {assignToUser.name}
                                            </>
                                        ) : 'Select User'
                                    ) : (
                                        assignToTeam ? (
                                            <>
                                                <i className="fas fa-users me-2"></i>
                                                {assignToTeam.name}
                                            </>
                                        ) : 'Select Team'
                                    )}
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="w-100">
                                    <Form.Control
                                        type="text"
                                        placeholder={`Search ${assignmentType.toLowerCase()}s`}
                                        className="mb-2 mx-2"
                                        style={{ width: 'calc(100% - 1rem)' }}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        value={searchTerm}
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    {assignmentType === 'User' ? (
                                        loadingUsers ? (
                                            <Dropdown.Item disabled>Loading users...</Dropdown.Item>
                                        ) : filteredUsers.length > 0 ? (
                                            filteredUsers.map(user => (
                                                <Dropdown.Item key={user._id} onClick={() => {
                                                    setAssignToUser(user);
                                                    setSearchTerm('');
                                                }} className="d-flex align-items-center">
                                                    <img
                                                        src={user.avatarUrl}
                                                        alt={user.name}
                                                        className="rounded-circle me-2"
                                                        width={25}
                                                        height={25}
                                                    />
                                                    {user.name}
                                                </Dropdown.Item>
                                            ))
                                        ) : (
                                            <Dropdown.Item disabled>No users found</Dropdown.Item>
                                        )
                                    ) : (
                                        loadingTeams ? (
                                            <Dropdown.Item disabled>Loading teams...</Dropdown.Item>
                                        ) : filteredTeams.length > 0 ? (
                                            filteredTeams.map(team => (
                                                <Dropdown.Item key={team._id} onClick={() => {
                                                    setAssignToTeam(team);
                                                    setSearchTerm('');
                                                }} className="d-flex align-items-center">
                                                    <i className="fas fa-users me-2"></i>
                                                    {team.name}
                                                </Dropdown.Item>
                                            ))
                                        ) : (
                                            <Dropdown.Item disabled>No teams found</Dropdown.Item>
                                        )
                                    )}
                                </Dropdown.Menu>
                            </Dropdown>
                        </Form.Group>
                    </Col>
                </Row>

                {/* Confirmation Request and Expected Return Date side-by-side */}
                <Row className="mb-3">
                    {/* <Col md={6}>
                        <Form.Group controlId="confirmationRequest">
                            <Form.Label>Confirmation Request</Form.Label>
                            <Form.Select
                                value={confirmationRequest}
                                onChange={(e) => setConfirmationRequest(e.target.value)}
                            >
                                <option value="">Select Option</option>
                                <option value="Email">Email</option>
                                <option value="SMS">SMS</option>
                                <option value="Both">Both</option>
                                <option value="None">None</option>
                            </Form.Select>
                        </Form.Group>
                    </Col> */}
                    <Col md={12}>
                        <Form.Group controlId="expectedReturnDate">
                            <Form.Label>Expected Return Date</Form.Label>
                            <Form.Control
                                type="date"
                                name="expectedReturnDate"
                                placeholder="Expected Return Date"
                                value={expectedReturnDate}
                                onChange={(e) => setExpectedReturnDate(e.target.value)}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                {/* Remarks */}
                <Form.Group className="mb-3">
                    <Form.Label>Remarks</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                    />
                </Form.Group>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onClose} disabled={isAssigning}>
                    Cancel
                </Button>
                <Button variant="primary" onClick={handleAssign} disabled={isAssigning || (assignmentType === 'User' ? !assignToUser : !assignToTeam)}>
                    {isAssigning ? 'Assigning...' : 'Assign Item'}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AssignInventoryModal;