import {Main, StyledSection, StyledList, StyledLocation} from "./Education";

export default function Employment() {
    return (
        <StyledSection>
            <Main>
                <h2>Employment</h2>
                <StyledList>
                    <li>Shift Supervisor / Barista Trainer | <StyledLocation>Starbucks, Boston University</StyledLocation></li>
                    <li>Jan 2024 - Present</li>
                </StyledList>
                <StyledList>
                    <li>Course Grader | <StyledLocation>CS101 Introduction to Computing, Boston University</StyledLocation></li>
                    <li>Feb - April 2025</li>
                </StyledList>
            </Main>
        </StyledSection>
    );
}