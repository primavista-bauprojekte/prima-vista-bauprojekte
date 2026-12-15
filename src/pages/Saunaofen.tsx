import CalcPage from '../components/common/CalcPage';
import SaunaofenCalculator from '../components/saunaofen/SaunaofenCalculator';

export default function Saunaofen() {
  return (
    <CalcPage className="page-intro--busy-photo" pageKey="sauna" crumbNumber="16" backgroundImage="/assets/img/leistungen/saunaofen-01.webp" photoSet="saunaofen" endCta wrapSection={false}>
      <SaunaofenCalculator />
    </CalcPage>
  );
}
