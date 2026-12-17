import TabButton from "../TabButton/TabButton.jsx";
import Tab from "../TabButton/Tab.jsx";
import { EXAMPLES } from "../../data-with-examples.js";
import { useState } from "react";
import Section from "../Sections/Section.jsx";
import Tabs from "../TabButton/Tab.jsx";

export default function Example() {
    const [selectedTopic, setSelectedTab] = useState();

    function handleSelect(Selectedbutton) {
        console.log(`You clicked the ${Selectedbutton} tab!`);
        setSelectedTab(Selectedbutton);
    }

    let tabContent = <p>Please select a topic to see an example.</p>;

    if (selectedTopic) {
        tabContent = (
            <div id="tab-content">
                <h3>{EXAMPLES[selectedTopic].title}</h3>
                <p>{EXAMPLES[selectedTopic].description}</p>
                <pre>
                    <code>{EXAMPLES[selectedTopic].code}</code>
                </pre>
            </div>
        );
    }

    return (
        <Section className="examples" id="examples" title="Examples">
            <Tabs               buttonProps={
                    <>
                        <TabButton
                            isActiveTab={selectedTopic === "components"}
                            onClick={() => {
                                handleSelect("components");
                            }}
                        >
                            {" "}
                            Components
                        </TabButton>
                        <TabButton
                            isActiveTab={selectedTopic === "jsx"}
                            onClick={() => {
                                handleSelect("jsx");
                            }}
                        >
                            {" "}
                            JSX
                        </TabButton>
                        <TabButton
                            isActiveTab={selectedTopic === "props"}
                            onClick={() => {
                                handleSelect("props");
                            }}
                        >
                            {" "}
                            Props
                        </TabButton>
                        <TabButton
                            isActiveTab={selectedTopic === "state"}
                            onClick={() => {
                                handleSelect("state");
                            }}
                        >
                            {" "}
                            State
                        </TabButton>
                    </>
                }>{tabContent}</Tabs>

            
        </Section>
    );
}
