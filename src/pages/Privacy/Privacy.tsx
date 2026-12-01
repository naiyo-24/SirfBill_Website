import LegalPolicyPage from '../../components/legal/LegalPolicyPage';

const Privacy = () => {
  return <LegalPolicyPage endpoint="/api/legal/privacy-policy" fallbackTitle="Privacy Policy" />;
};

export default Privacy;
