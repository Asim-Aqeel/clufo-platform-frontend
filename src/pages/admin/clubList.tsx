import { ChangeEvent, useCallback, useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { apiCall } from 'helpers/api';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import toast from 'react-hot-toast';
import usePaginatedTable from 'hooks/usePaginatedTable';
import { icon } from 'leaflet';
import { useState } from 'react';
import { useModal } from 'hooks/genericModal';
import { GenericModal } from 'hooks/genericModal';
import { Form } from 'react-bootstrap';

export type ClubList = {
  name: string;
  email: string;
  status: string;
  city: string;
  country: string;
  createdAt: string;
  paymentStatus: string;
};

const clubHeaders = {
  name: 'Club Name',
  email: 'Email',
  status: 'Status',
  city: 'City',
  country: 'Country',
  createdAt: 'Created At',
  paymentStatus: 'Payment Status',
};

const ClubList = () => {
  const { isOpen, open, close } = useModal();
  const [selectedClub, setSelectedClub] = useState<any>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentError, setPaymentError] = useState(false);
  const [sending, setSending] = useState(false);

  const perPage = 10;

  const actions = [
    {
      label: 'Payment',
      onClick: (row: any) => {
        if (['pending', 'paid', 'failed'].includes(row.paymentStatus)) return;
        setSelectedClub(row);
        setPaymentAmount('');
        setPaymentError(false);
        open();
      },
      className: 'btn-outline-primary',
      icon: '',
      disabled: (row: any) => ['pending', 'paid', 'failed'].includes(row.paymentStatus),
    },
    {
      label: 'Approve',
      onClick: (row: any) => updateClubStatus('approve', row),
      className: 'btn-outline-primary',
      icon: ""
    },
    {
      label: 'Reject',
      onClick: (row: any) => updateClubStatus('reject', row),
      className: 'btn-outline-warning',
      icon: ""
    },
  ];

  const handleSendPayment = async () => {
  if (!paymentAmount) {
    setPaymentError(true);
    return;
  }

  setSending(true);

  try {
    const res = await apiCall(`/api/admin/clubs/send-payment-link`, {
      method: 'POST',
      body: {
        clubId: selectedClub._id,
        amount: paymentAmount
      }
    });
    
    if (res.data.success) {
      toast.success('Payment link sent!');
      refresh();
      close();
    }
    setSending(false);
  } catch (err: any) {
    setSending(false);
    toast.error(err.message || 'Failed to send payment link');
  } 
};


  const fetchClubs = useCallback(async (page: number, perPage: number) => {
    const result = await apiCall(`/api/admin/clubs?page=${page}&perPage=${perPage}&reference=paymentId`, {
      method: 'GET',
    });
    const total = Number(result.headers.get('X-Total-Count')) || 0;
    const dataWithStatus = result.data.map((item: any) => ({
      ...item,
      paymentStatus: item.paymentId.status || 'not_requested',
    }));
    return { data: dataWithStatus, total };
  }, []);

  const columns = GenericTablecolumns(clubHeaders, actions)
  // .map((col) => {
  //   if ('accessorKey' in col && col.accessorKey === 'paymentStatus') {
  //     return {
  //       ...col,
  //       cell: (info: any) => {
  //         const status = info.row.original.paymentStatus;
  //         let label = '';
  //         let badge = '';

  //         switch (status) {
  //           case 'pending':
  //             label = 'Pending';
  //             badge = 'warning';
  //             break;
  //           case 'paid':
  //             label = 'Received';
  //             badge = 'success';
  //             break;
  //           case 'failed':
  //             label = 'Failed';
  //             badge = 'danger';
  //             break;
  //           default:
  //             label = 'Not Requested';
  //             badge = 'secondary';
  //         }

  //         return <span className={`badge bg-${badge}`}>{label}</span>;
  //       }
  //     };
  //   }
  //   return col;
  // });

  const { table, refresh } = usePaginatedTable({
    fetchApi: fetchClubs,
    columns,
    pageSize: perPage,
  });

  useEffect(() => {
    refresh();
  }, []);

  const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    table.setGlobalFilter(e.target.value || undefined);
  };

  const updateClubStatus = async (status: string, row: any) => {
    try {
      await apiCall(`/api/admin/clubs/${row._id}/${status}`, {
        method: 'PUT',
      });
      toast.success(`Club ${status} successfully`);
      fetchClubs;
    } catch (error: any) {
      toast.error(`Failed to ${status} club: ${error.message}`);
    }
  }

  return (
    <div>
      <PageBreadcrumb items={[{ label: 'Club List', url: '/clubs' }]} />
      <div className="mb-9">
        <h2 className="mb-5">Clubs</h2>

        <AdvanceTableProvider {...table}>
          <div className="mb-4">
            <Row className="g-3">
              <Col xs="auto">
                <SearchBox
                  placeholder="Search clubs"
                  onChange={handleSearchInputChange}
                />
              </Col>
              <Col
                xs="auto"
                className="scrollbar overflow-hidden-y flex-grow-1"
              />
            </Row>
          </div>

          <div className="mx-n4 px-4 mx-lg-n6 px-lg-6 bg-body-emphasis border-top border-bottom border-translucent position-relative top-1">
            <GenericTable />
          </div>
        </AdvanceTableProvider>
      </div>

      <GenericModal
        size='sm'
        show={isOpen}
        onClose={() => {
          close();
          setPaymentError(false);
        }} title="Send Payment Link"
        confirmText="Send Payment Link"
        onConfirm={handleSendPayment}
        confirmDisabled={sending}
      >
        <Form.Group controlId="paymentAmount">
          <Form.Label>Payment Amount</Form.Label>
          <Form.Control
            type="number"
            value={paymentAmount}
            onChange={(e) => {
              setPaymentAmount(e.target.value);
              if (e.target.value) setPaymentError(false);
            }}
            placeholder="Enter payment amount"
            required
            isInvalid={paymentError}
          />
          <Form.Control.Feedback type="invalid">
            Payment amount is required.
          </Form.Control.Feedback>
        </Form.Group>
        <style>
          {`.modal-footer .btn-secondary { display: none !important; }`}
        </style>
      </GenericModal>
    </div>
  );
};

export default ClubList;