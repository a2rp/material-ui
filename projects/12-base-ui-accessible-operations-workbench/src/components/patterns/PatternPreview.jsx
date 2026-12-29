// PatternPreview.jsx: Routes each catalog entry to its matching live example.
import DisclosureExamples from "./DisclosureExamples.jsx";
import FeedbackExamples from "./FeedbackExamples.jsx";
import FormsAndInputExamples from "./FormsAndInputExamples.jsx";
import NavigationExamples from "./NavigationExamples.jsx";
import OverlayExamples from "./OverlayExamples.jsx";

const PatternPreview = ({ item }) => {
  if (item.family === "forms")
    return <FormsAndInputExamples itemId={item.id} />;
  if (item.family === "navigation")
    return <NavigationExamples itemId={item.id} />;
  if (item.family === "overlays") return <OverlayExamples itemId={item.id} />;
  if (item.family === "disclosure")
    return <DisclosureExamples itemId={item.id} />;
  if (item.family === "feedback") return <FeedbackExamples itemId={item.id} />;

  return <p className="demo-help">This example is not available.</p>;
};

export default PatternPreview;
