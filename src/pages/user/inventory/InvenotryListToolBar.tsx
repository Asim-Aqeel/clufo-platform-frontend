import { UilSearch, UilPlus, UilApps, UilListUl } from '@iconscout/react-unicons';
import { Button, Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const InventoryListToolBar = () => {
    const navigate = useNavigate();
    return (
        <div
            className="p-2 px-3 mb-4 d-flex align-items-center justify-content-between"
            style={{
                backgroundColor: '#fff',
                borderRadius: '0.5rem',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06)',
            }}
        >
            <div style={{ flexGrow: 1, maxWidth: '300px' }}>
                <InputGroup>
                    <Form.Control
                        placeholder="Search User"
                        style={{
                            borderRadius: '0.5rem 0rem 0rem 0.5rem',
                            border: '1px solid #ddd',
                            backgroundColor: '#fff',
                        }}
                    />
                    <InputGroup.Text
                        style={{
                            backgroundColor: '#fff',
                            border: '1px solid #ddd',
                            borderLeft: 'none',
                        }}
                    >
                        <UilSearch size="16" />
                    </InputGroup.Text>
                </InputGroup>
            </div>

            <div className="d-flex align-items-center gap-2 ms-3">
                {/* <Button
                    style={{
                        // backgroundColor: '#7b61ff',
                        // borderColor: '#7b61ff',
                        // borderRadius: '0.3rem',
                        padding: '0.375rem 0.75rem',
                    }}
                    className="d-flex align-items-center outline-primary"
                    variant="outline-primary"
                    onClick={()=> navigate('/apps/teams/add-sub-team')}
                >
                    <UilPlus size="16" className="me-1" />
                    Add New Sub Team
                </Button> */}

                <Button
                    style={{
                        // backgroundColor: '#7b61ff',
                        // borderColor: '#7b61ff',
                        // borderRadius: '0.3rem',
                        padding: '0.375rem 0.75rem',
                    }}
                    className="d-flex align-items-center "
                    variant="primary"
                    onClick={()=> navigate('/apps/teams/add')}
                >
                    <UilPlus size="16" className="me-1" />
                    Add New Inventory
                </Button>

                <Button
                    variant="light"
                    className="p-2 d-flex align-items-center justify-content-center"
                    style={{ borderRadius: '0.3rem' }}
                >
                    <UilApps size="16" />
                </Button>
                <Button
                    variant="light"
                    className="p-2 d-flex align-items-center justify-content-center"
                    style={{ borderRadius: '0.3rem' }}
                >
                    <UilListUl size="16" />
                </Button>
            </div>
        </div>
    )
}

export default InventoryListToolBar