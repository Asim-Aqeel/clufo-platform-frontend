import ComponentContainerCard from '@/components/ComponentContainerCard';
import { Button } from 'react-bootstrap';
// import { withSwal } from 'react-sweetalert2'
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
const ReactSwal = withReactContent(Swal);
const openAlert = options => {
  ReactSwal.fire(options);
};
const AllSweetAlerts = props => {
  const {
    swal
  } = props;
  return <>
      <ComponentContainerCard id="basic" title="Basic" titleClass="mb-3">
        <Button type="button" className="btn btn-primary" id="sa-basic" onClick={() => openAlert({
        title: "Any fool can use a computer!"
      })}>
          Click me
        </Button>
      </ComponentContainerCard>

      <ComponentContainerCard id="title" title="A Title with a Text Under" titleClass="mb-3">
        <Button type="button" className="btn btn-primary" id="sa-title" onClick={() => openAlert({
        title: "The Internet?",
        text: "That thing is still around?",
        icon: "question"
      })}>
          Click me
        </Button>
      </ComponentContainerCard>

      <ComponentContainerCard id="message" title="Message" titleClass="mb-3">
        <div className="hstack gap-2">

          <button type="button" className="btn btn-success" id="sa-success" onClick={() => openAlert({
          title: "Good job!",
          text: "You clicked the button!",
          icon: "success"
        })}>
            Success
          </button>

          <button type="button" className="btn btn-warning" id="sa-warning" onClick={() => ReactSwal.fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#28bb4b",
          cancelButtonColor: "#f34e4e",
          confirmButtonText: "Yes, delete it!"
        }).then(result => {
          if (result.value) {
            ReactSwal.fire("Deleted!", "Your file has been deleted.", "success");
          }
        })}>
            Warning
          </button>

          <button type="button" className="btn btn-info" id="custom-html-alert" onClick={() => openAlert({
          title: "<i>HTML</i> <u>example</u>",
          icon: "info",
          html: "You can use <b>bold text</b>, " + '<a href="//techzaa.in/">links</a> ' + "and other HTML tags",
          showCloseButton: true,
          showCancelButton: true,
          customClass: {
            confirmButton: "btn btn-confirm",
            cancelButton: "btn btn-cancel ms-1"
          },
          confirmButtonText: '<i class="mdi mdi-thumb-up-outline"></i> Great!',
          cancelButtonText: '<i class="mdi mdi-thumb-down-outline"></i>'
        })}>
            info
          </button>
          <button type="button" className="btn btn-danger" id="sa-error" onClick={() => openAlert({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
          footer: "<a href>Why do I have this issue?</a>"
        })}>
            Error
          </button>
        </div>
      </ComponentContainerCard>

      <ComponentContainerCard id="longcontent" title="Long content Images Message" titleClass="mb-3">
        <button type="button" className="btn btn-primary" id="sa-long-content" onClick={() => openAlert({
        imageUrl: "https://placeholder.pics/svg/300x1500",
        imageHeight: 1500,
        imageAlt: "A tall image"
      })}>
          Click me
        </button>
      </ComponentContainerCard>

      <ComponentContainerCard id="parameter" title="Parameter" titleClass="mb-3">
        <button type="button" className="btn btn-primary" id="sa-params" onClick={() => ReactSwal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        customClass: {
          confirmButton: "btn btn-success mt-2",
          cancelButton: "btn btn-danger ms-2 mt-2"
        },
        buttonsStyling: false
      }).then(result => {
        if (result.value) {
          ReactSwal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
            confirmButtonColor: "#4a4fea"
          });
        } else if (
        // Read more about handling dismissals
        result.dismiss === ReactSwal.DismissReason.cancel) {
          ReactSwal.fire({
            title: "Cancelled",
            text: "Your imaginary file is safe :)",
            icon: "error",
            confirmButtonColor: "#4a4fea"
          });
        }
      })}>
          Click me
        </button>
      </ComponentContainerCard>
    </>;
};
export default AllSweetAlerts;