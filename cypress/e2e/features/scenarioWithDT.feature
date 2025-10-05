Feature: Scenarios using datatable

  Scenario: User trying to log into Yahoo
    Given I try to navigate to Yahoo mail account
    When I click on Sign in button
      |username|Password|
      |sesi_k19@yahoo.co.uk| password|

    Scenario: Calculate brick block required
      Given I navigate to brick calculator site
      When I enter below in meters:
      |height|length|
      |8     | 5    |
      When I select Block option
      Then number of bricks displayed on clicking Calculate

