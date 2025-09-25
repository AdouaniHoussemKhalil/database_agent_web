import { useState } from "react";
import { ConnectionStepGeneral } from "./ConnectionStepGeneral";
import { ConnectionStepSecurity } from "./ConnectionStepSecurity";
import { ConnectionStepSummary } from "./ConnectionStepSummary";
import Button from "../../../components/common/Button";
import {
  createConnection,
  updateConnection,
} from "../services/connectionServices";
import { routes } from "../../../components/routing/Routes";
import { useNavigate } from "react-router";
import { ChevronDown, ChevronUp } from "lucide-react";
import H1 from "../../../components/common/Title";
import { useConnections } from "../../../contexts/ConnectionContext";

const steps = [
  {
    label: "Informations générales",
    Component: ConnectionStepGeneral,
  },
  {
    label: "Sécurité",
    Component: ConnectionStepSecurity,
  },
  {
    label: "Récapitulatif",
    Component: ConnectionStepSummary,
  },
];

export const ConnectionFormStepper = ({ initialData = null }) => {
  const [openSections, setOpenSections] = useState([false, false, true]);
  const [formData, setFormData] = useState(
    initialData || {
      name: "",
      host: "",
      trusted_connection: false,
      trust_server_certificate: true,
      username: "",
      password: "",
    }
  );

  const { connections, setConnections } = useConnections();

  const navigate = useNavigate();
  const forEditing = !!initialData;

  const canValidCreation =
    formData.name &&
    formData.host &&
    formData.trust_server_certificate &&
    (formData.trusted_connection || (formData.username && formData.password));

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const toggleSection = (index) => {
    setOpenSections((prev) =>
      prev.map((open, i) => (i === index ? !open : open))
    );
  };

  const handleSubmit = async () => {
    forEditing
      ? await updateConnection(initialData.id, formData).then(() => {
          const updated = [...connections];
          setConnections(
            updated.map((x) =>
              x.id === initialData.id ? { ...formData, id: initialData.id } : x
            )
          );
          navigate(routes.connections);
        })
      : await createConnection(formData).then(() => {
          navigate(routes.connections);
          window.location.reload();
        });
  };

  return (
    <div className={`w-full max-w-4xl mt-5 p-6`}>
      <div className="px-4 mb-10">
        <H1 value={"Ajouter une connexion"} />
      </div>

      {steps.map(({ label, Component }, index) => (
        <div key={index} className="mb-4 rounded-xl overflow-hidden">
          <div
            className="flex justify-between items-center px-4 py-3"
            onClick={() => toggleSection(index)}
          >
            <h2 className="font-bold text-lg">{label}</h2>
            {openSections[index] ? <ChevronUp /> : <ChevronDown />}
          </div>

          {openSections[index] && (
            <div className="p-4">
              <Component
                data={formData}
                onChange={index < 2 ? handleChange : undefined}
              />
            </div>
          )}
        </div>
      ))}

      <div className="mt-6 text-right">
        <Button
          isDisabled={!canValidCreation}
          text={"Sauvegarder"}
          onClick={handleSubmit}
        />
      </div>
    </div>
  );
};
