Feature: Check if Visa Required or not for non British Citizens
    Check does foreign citizen required visa

    Background:
        Given I am on Get UK Visa website

    Scenario Outline: A "<Country>" citizen coming to UK
        When I Start the process
        And Select "<Country>" from drop down list
        And Select "<reason>" for tourism
        And Answer will I be travelling with family member
        Then It will be informed, need a visa to come to the UK
        Examples:
            | Country | reason  |
            | Ukraine | tourism |
            | Turkey  | tourism |

    Scenario Outline: A "<Country>" citizen coming to UK who doesn't need visa
        When I Start the process
        And Select "<Country>" from drop down list
        And Select "<reason>" for tourism
        Then It will be informed, visa not required
        Examples:
            |Country|   reason|
            |Cyprus|   tourism|


