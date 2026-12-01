import LegalPolicyPage from '../../components/legal/LegalPolicyPage';

const Security = () => {
  return <LegalPolicyPage endpoint="/api/legal/data-security-policy" fallbackTitle="Data Security" />;
};

export default Security;
