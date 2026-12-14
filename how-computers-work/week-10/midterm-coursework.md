# ADL Gamified

The purpose of the app is to capture data from different sources to profile the daily habits of the user, than consolidate and aggregate this data into useful information and finally, create a gamified experience for the user to act on this consolidated data.

## Specification

So the first question is: What data do we need and how to gather it?

For the sake of this demo, the data considered will be:

- Vitals from smartwatch
- Screen time from smartphone
- Nutritional data from smart food scale
- Room presence and permanence from movement sensors in each room

## Architecture

```mermaid
flowchart TD
    subgraph Client["Ingestion Pipeline (Client)"]
        subgraph Watch[Smartwatch vitals]
            A1[Smartwatch] --> |Bluetooth LE| B1[Smartphone OS Health Platform]
            B1 --> |New data notification| C1[Smartphone Application]
            C1 --> D1[Smartwatch vitals adapter]
        end

        subgraph Screen[Smartphone screen time]
            A2[Smartphone OS] --> |Usage statistics API| B2[Smartphone Application]
            B2 --> |Scheduled execution| C2[Retrieve Usage Statistics]
            C2 --> D2[Smartphone screen time adapter]
        end

        subgraph Scale[Smart food scale]
            A3[Smart Scale] --> |Bluetooth LE| B3[Scale proprietary smartphone application]
            B3 --> |Sync| C3[Smartphone OS Health Platform]
            C3 --> D3[Smart scale adapter]
        end

        subgraph Sensors[Movement sensors]
            A4[Movement Sensors] --> |Zigbee events| B4[Zigbee Coordinator]
            B4 --> C4[Home Gateway - Raspberry Pi]
            C4 --> D4[Zigbee Communication Library]
            D4 --> E4[Movement sensor adapter]
        end
    end

    subgraph Server["Data handling (Server)"]
        D1 --> |HTTPs| A
        D2 --> |HTTPs| A
        D3 --> |HTTPs| A
        E4 --> |HTTPs| A

        A[Data Ingestion API] --> |Persist telemetry| B[(Telemetry Database)]
        C[Cron Scheduler] --> |Triggers| D[Aggregation Worker]
        D --> |Read telemetry| B
        D --> |Calculate aggregates| E[(Aggregated Data Database)]
        F[ADL Gamified API] --> |Read aggregated data| E
        F --> |Consumes API| G[Smartphone Application]
    end
```

#### Smartwatch vitals

Smartwatches are designed to be connected to your smartphone via Bluetooth LE, the data is exposed via the smartphone's OS health platform API (Apple HealthKit for iOS or HealthConnect for Android). Therefore the smartphone application just needs to get that data through the correct API for the device, pass it through a normalization layer, which is the Smartwatch vitals adapter and make an HTTPs request to the Data Ingestion API.

###### Resources

- [Apple HealthKit](https://developer.apple.com/documentation/healthkit)
- [Android HealthConnect](https://developer.android.com/health-and-fitness/health-connect)

#### Smartphone screentime

For Android devices, Android exposes the UserStatsManager API, for Apple devices, the ScreenTime API. Therefore the smartphone application just needs to get that data through the correct API for the device, pass it through a normalization layer, which is the Smartphone screentime adapter and make an HTTPs request to the Data Ingestion API

###### Resources

- [Apple ScreenTime API](https://developer.apple.com/documentation/screentime)
- [Android UserStatsManager](https://developer.android.com/reference/android/app/usage/UsageStatsManager)

#### Smart food scale

The scale finishes a measurement and sends it to the connected smartphone via Bluetooth LE. Then the proprietary scale application receives the measurement through the device manufacturer's protocol. Some smart scales have integrated computer vision and can determine what food it is calling and its nutritional value. However for the ones that don't have it, a food identification step is needed, either through user input, barcode, or computer vision software provided by the scale proprietary application. After food is measured and identified, the data is synchronized with the Smartphone OS Health Platform. From there, the process is the same as the smartwatch vitals

Note that for smart scales that do not integrate with the Smartphone OS Health Platform, this does not work, therefore those are not supported.

###### Resources

- [Apple HealthKit](https://developer.apple.com/documentation/healthkit)
- [Android HealthConnect](https://developer.android.com/health-and-fitness/health-connect)

#### Movement sensors

PIR movement sensors are installed in each room, those generate events that are sent to the Zigbee coordinator through the Zigbee protocol, then the coordinator forwards the Home Gateway through USB or any serial communication method. Inside the Home Gateway, the Zigbee communication library interprets the received data through the Zigbee protocol and the movement sensor adapter normalizes the data. Then the Home Gateway makes an HTTPs request to the Data Ingestion API

###### Note
Zigbee reduces the power consumption but requires a coordinator and gateway.

###### Resources

- [Zigbee Linux Gateway](https://software-dl.ti.com/simplelink/esd/zigbee_3_0_Linux/1.0.1/exports/Documents/Z-Stack%20Linux%20Gateway%20-%20Quick%20Start%20Guide.html)

#### Server

When the HTTPs request comes to the Data Ingestion API, the API connects to a database using the database's protocol over TCP/IP with TLS encryption and persists the data received to the Telemetry Database. On another process, controlled by the OS cron daemon, the aggregation worker connects to the Telemetry Database, queries it for new records, aggregates the data, connects to the Aggregated Data Database and persists the results. This process, contrary to the Data Injection API, is not long running, but started by the cron daemon on a given interval. The code then runs, aggregates the data, and finishes. On another long running process, the ADL Gamified API connects to the Aggregated Data Database and is responds to requests by the smartphone application.

Each adapter converts heterogeneous device-specific data into a unified data representation for the telemetry. Then the aggregation worker transforms the low-level sensor events like n consecutive events for "presence detected in bedroom" into high-level information like "stayed in bedroom between x and y".

###### Note
Periodic aggregation reduces continuous processing requirements but allows for stale data in app.

###### Resources

- [Linux Cron Daemon](https://man7.org/linux/man-pages/man8/crond.8.html)

## Problems to address

#### Application is not always running
Most data sources communicate with the smartphone application and the application sends the data to the server, however, the application is usually not running and, when this happens, all data is lost. The solution is to have the telemetry gathering happen in an OS background service.

###### Resources
- [Android Background Service](https://developer.android.com/develop/background-work/background-tasks/persistent)
- [Apple Background Service](https://developer.apple.com/documentation/HealthKit/HKHealthStore/enableBackgroundDelivery%28for%3Afrequency%3AwithCompletion%3A%29)

#### Unreliability telemetry
Telemetry data may be lost when server is down or when the client does not have internet, or even when a request fails. The solution is to have a local event queue running in the client, both the smartphone application and the home gateway. In both cases, there will be a local event queue running as a background service and when new data comes, instead of calling the API, it publishes to the event queue. Then both the smartphone application and the home gateway software reacts to new events to call the Data Ingestion API

###### Note
Local event queues improve reliability during network outages but introduces complexity.

###### Resources
- [Android Background Service](https://developer.android.com/develop/background-work/background-tasks/persistent)
- [Apple Background Service](https://developer.apple.com/documentation/HealthKit/HKHealthStore/enableBackgroundDelivery%28for%3Afrequency%3AwithCompletion%3A%29)
- [Linux Background Service](https://freedesktop.org/software/systemd/man/latest/systemd.service.html)

## Origniality statement
The proposed architecture is completely my own. It consists in a modular ingestion approach with independent adapters, asynchronous semantic aggregation of raw sensor data into activity information and persistent local event queues to improve reliability and resilience.