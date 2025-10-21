import styled from "styled-components";
import {Main, StyledSection, StyledList, StyledLocation} from "./Education";
import {useState} from "react";

const CalculatorWrapper = styled.div`
    border-top: 2px solid #204165;
    text-align: center;
    font-family: Courier, monospace;
    
    h3 {
        margin: 10px;
    }
    
    label {
        display: block;
    }

    input {
        width: 50px;
        height: 50px;
        border: 1px solid #204165;
        text-align: center;
        font-family: Courier, monospace;
        font-size: calc(20px);
    }

    output {
        border: 1px solid #204165;
        width: 50px;
        height: 50px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-family: Courier, monospace;
        font-size: calc(20px);
        margin: 10px auto;
        background-color: white;
    }
`;

const ButtonWrapper = styled.div`
    margin: 10px 0 10px 0;
    
    button {
        width: 25px;
        height: 25px;
        border-radius: 50%;
        border: 1px solid #204165;
        background-color: pink;
    }
`;

export default function Projects() {
    const [firstNum, setFirstNum] = useState("");
    const [secondNum, setSecondNum] = useState("");
    const [result, setResult] = useState<string | number>("");

    const num1 = Number(firstNum);
    const num2 = Number(secondNum);

    const doAdd = () => setResult(num1 + num2);
    const doSubtract = () => setResult(num1 - num2);
    const doMultiply = () => setResult(num1 * num2);
    const doDivide = () => setResult(num1 / num2);
    const doPower = () => {
        let total = 1;
        for (let i = 0; i < num2; i++) {
            total *= num1;
        }
        setResult(total);
    }
    const doClear = () => {
        setFirstNum("");
        setSecondNum("");
        setResult("");
    };
    const negResult = (result: string | number) => {
        return {
            color: Number(result) < 0 ? "red" : "black"
        };
    }

    return (
        <StyledSection>
            <Main>
                <h2>Projects</h2>

                <StyledList>
                    <li>Web Designer | <StyledLocation>Women in Computer Science Club Website, Boston
                        University</StyledLocation></li>
                    <li>May - Aug 2025</li>
                </StyledList>
                <StyledList>
                    <li>Lead Media Developer | <StyledLocation>Instagram Starter Pack, Chinatown ACCESS</StyledLocation>
                    </li>
                    <li>Jan - May 2024</li>
                </StyledList>

                <CalculatorWrapper>
                    <h3>Calculator</h3>
                    <label>First Number: </label>
                    <input type="text" value={firstNum} onChange={(e) => setFirstNum(e.target.value)}/>

                    <label>Second Number: </label>
                    <input type="text" value={secondNum} onChange={(e) => setSecondNum(e.target.value)}/>

                    <ButtonWrapper>
                        <button onClick={doAdd}>+</button>
                        <button onClick={doSubtract}>-</button>
                        <button onClick={doMultiply}>*</button>
                        <button onClick={doDivide}>/</button>
                        <button onClick={doPower}>**</button>
                    </ButtonWrapper>

                    <button onClick={doClear}>Clear</button>
                    <p>Result: </p>
                    <output id="output" style = {negResult(result)}>{result}</output>
                </CalculatorWrapper>
            </Main>
        </StyledSection>
    );
}