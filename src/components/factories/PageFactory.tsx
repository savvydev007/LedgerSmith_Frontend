import { IStepData } from "@data/questions";
import { PAGE_TYPE } from "@utils/enums";
import { EndPage, SummaryPage } from "@/components/stepPages";

export const PageFactory = (props: IStepData) => {
  switch (props.type) {
    case PAGE_TYPE.SUMMARY:
      return <SummaryPage {...props} />;
    case PAGE_TYPE.ENDOFFORM:
      return <EndPage {...props} />;
  }
};
