import { VILPZ_HTML } from "./vilpz-html";

export default function Accueil() {
  return <div dangerouslySetInnerHTML={{ __html: VILPZ_HTML }} />;
}
