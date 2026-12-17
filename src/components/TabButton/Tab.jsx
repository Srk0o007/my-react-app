export default function Tabs  ({children, buttonProps, ButtonContainer = "menu"}) {

    //custom props for button container, passed from parent component has to be caps 
    //componet identifier simply recieves as avalue and is used to render the component in the return statement
    //props them must be usable as a component identifier as a custom component in receiving component, so it must be capitalized to be used as a component identifier in the return statement

    //const ButtonContainer = buttoncontainer;
    return (
        <>
        <ButtonContainer>{buttonProps} </ButtonContainer>
        {children}
        </>
        
    )
} 