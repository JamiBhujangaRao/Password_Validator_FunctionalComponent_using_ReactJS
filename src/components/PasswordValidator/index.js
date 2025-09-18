import {useState} from 'react'
import {
  MainContainer,
  CardContainer,
  Heading,
  About,
  PasswordInput,
  WarningMsg,
} from './styledComponents'

const PasswordValidator = () => {
  const [password, setPassword] = useState('')

  const onChangePassword = event => {
    setPassword(event.target.value)
  }

  return (
    <MainContainer>
      <CardContainer>
        <Heading>Password Validator</Heading>
        <About>Check how strong and secure is your password</About>

        <PasswordInput
          type="password"
          value={password}
          onChange={onChangePassword}
        />

        {password.length < 8 && (
          <WarningMsg>Your password must be at least 8 characters</WarningMsg>
        )}
      </CardContainer>
    </MainContainer>
  )
}

export default PasswordValidator
