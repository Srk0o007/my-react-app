import CoreConcept from "../../../src/components/CoreConcepts/CoreConcept.jsx";
import { CORE_CONCEPTS } from "../../../src/data-with-examples.js";
import Section from "../Sections/Section.jsx";

export default function CoreConcepts() {
  return (
    <Section className="concepts" id="core-concepts" title="Core Concepts">
     

      <ul>
        {CORE_CONCEPTS.map((conceptItems) => (
          <CoreConcept key={conceptItems.title} {...conceptItems} />
        ))}
      </ul>
    </Section>
  );
}
