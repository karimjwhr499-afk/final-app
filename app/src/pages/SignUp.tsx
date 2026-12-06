import SignUpForm from "../components/auth/SignUpForm";
import Container from "../components/Re-UsableCom/Container";
import Heading from "../components/Re-UsableCom/Heading";

export default function SignUp() {
  return (
    <Container>
      <Heading title="Register"/>
      <SignUpForm/>
    </Container>
  );
}
