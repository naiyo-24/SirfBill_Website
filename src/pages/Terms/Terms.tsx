import LegalPolicyPage from '../../components/legal/LegalPolicyPage';

const Terms = () => {
  return <LegalPolicyPage endpoint="/api/legal/terms-and-conditions" fallbackTitle="Terms & Conditions" />;
};

export default Terms;
