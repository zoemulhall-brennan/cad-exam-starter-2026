import { SQSHandler } from "aws-lambda";


export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  for(const record of event.Records) {
    const failure = JSON.parse(record.body);
    const snsRecord = failure.requestPayload.Records[0].Sns;
    const message = JSON.parse(snsRecord.Message);
    console.log("Failed event: ", JSON.stringify(message));
    console.log("Attributes: ", JSON.stringify(snsRecord.MessageAttributes));
    console.log("Error: ", failure.responsePayload.errorMessage);
  }
};
