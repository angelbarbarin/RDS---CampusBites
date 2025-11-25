Feature: The Episode Where Users Explore Today's Promotions

  Scenario: Users view all active promotions of the day
    Given the user is authenticated in UniFood
    And there are active promotions for today
    When the user opens the promotions section
    Then the system should display all active promotions
    And each promotion should show title, description, and valid-until time

  Scenario: No promotions are available today
    Given the user is authenticated in UniFood
    And there are no active promotions for today
    When the user opens the promotions section
    Then the system should show a message indicating there are no promotions

  Scenario: Promotions fail to load due to server error
    Given the user is authenticated in UniFood
    And the promotions service is temporarily unavailable
    When the user opens the promotions section
    Then the system should show an error message indicating a temporary issue
