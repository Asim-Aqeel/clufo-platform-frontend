import AppProvidersWrapper from "./components/wrappers/AppProvidersWrapper";
import AppRouter from "./routes/router";

// swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/effect-flip';
import 'swiper/css/mousewheel';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'flatpickr/dist/flatpickr.min.css';
import '@/assets/scss/app.scss';
import configureFakeBackend from "./helpers/fake-backend";
configureFakeBackend();
function App() {
  return <>
      <AppProvidersWrapper>
        <AppRouter />
      </AppProvidersWrapper>
    </>;
}
export default App;