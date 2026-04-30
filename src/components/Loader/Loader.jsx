import { LOGO } from "../../data/siteData";
import "./Loader.css";

export default function Loader({ hidden }) {
  return (
    <div id="loader" className={hidden ? "hidden" : ""}>
      <div className="loader-inner">
        <img src={LOGO} alt="SAFHE Logo" className="loader-logo" />
        <div className="loader-bar">
          <div className="loader-fill" />
        </div>
        <p className="loader-text">Caring for Lives, Building Futures</p>
      </div>
    </div>
  );
}