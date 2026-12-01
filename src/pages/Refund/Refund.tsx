import LegalPolicyPage from '../../components/legal/LegalPolicyPage';

const Refund = () => {
  return <LegalPolicyPage endpoint="/api/legal/refund-policy" fallbackTitle="Refund Policy" />;
};

export default Refund;
