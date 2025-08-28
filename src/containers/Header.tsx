// components
import { useState, useRef } from 'react'
import Wrapper from 'components/header/Wrapper'
import Layout, { AutoLayout } from 'components/header/Layout'
import Logo from 'components/header/Logo'
import ControlBtn from 'components/header/ControlBtn'
import styled from 'styled-components'
import * as styles from 'lib/styles/styles'
import palette from 'lib/styles/palette'
import Speech1 from './speech'


const Header = ({
  onSend,
  onset,
  onNavToggle, 
  onOptionToggle, 
  onLearningToggle
}: Props) => {
console.log(onSend)
const [yyy, sety] = useState<string>("");
const handleAudio = () => {
  console.log(onSend.current.innerHTML);
  let str = onSend.current.innerHTML
  let x = str.substr(str.indexOf('<p>')+1).trim("</p>")
  var split = x.split("</p>");
  let z = [ split.slice(0, -1).join("</p>") ].concat(split.slice(-1))[0]
  let y = z.replace(/<p>/g,'').replace(/<\/p>/g,'')
  console.log(y)
  sety(y)

}
  return (
    <Wrapper>
      <Layout>
        <AutoLayout>
          <Logo />
          <div>
            {/* <Speech1 data={yyy}/>
            <Btn onClick={handleAudio}>Audio</Btn> */}
            <ControlBtn message="Speech" onClick={onset} />
            <ControlBtn message="Contents" onClick={onNavToggle} />
            <ControlBtn message="Setting" onClick={onOptionToggle} />
            <ControlBtn message="Highlights" onClick={onLearningToggle} />
          </div>
        </AutoLayout>
      </Layout>
    </Wrapper>
  );
}
const Btn = styled.button`
  height: 100%;
  padding: 0 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: .1s ${styles.transition};
  outline: none;

  &:focus, &:hover {
    color: ${palette.blue3};
  }

  &:first-child {
    margin-left: 8px;
  }
`;
interface Props {
 onSend:any;
 onset:(value?: boolean) => void;
  onNavToggle: (value?: boolean) => void;
  onOptionToggle: (value?: boolean) => void;
  onLearningToggle: (value?: boolean) => void;
}

export default Header