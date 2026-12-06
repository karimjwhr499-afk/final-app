import SignInForm from "../components/auth/SignInForm";
import Container from "../components/Re-UsableCom/Container";
import Heading from "../components/Re-UsableCom/Heading";


export default function SignIn() {
  return (
    <Container>
        <Heading title="Login"/>
        <SignInForm/>
    </Container>
  )
}
