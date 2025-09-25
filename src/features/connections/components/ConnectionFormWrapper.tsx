import { useLocation } from 'react-router-dom';
import { ConnectionFormStepper } from './ConnectionFormStepper';

export function ConnectionFormWrapper() {
  const location = useLocation();
  const connection = location.state?.connection;

  if (!connection) {
    return <ConnectionFormStepper />
  }

  return <ConnectionFormStepper initialData={connection} />;
}
