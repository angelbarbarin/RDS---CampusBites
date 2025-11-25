Feature: The Episode Where Users Rate Food in Multiple Categories

  Scenario: User successfully rates food in all categories
    Given the user is authenticated
    And the user has access to the rating interface
    When the user submits ratings for service, taste, and presentation
    Then the system should save the multi-category rating
    And the system should confirm the rating submission

  Scenario: User skips one category
    Given the user is authenticated
    And the user has access to the rating interface
    When the user submits only two categories
    Then the system should reject the rating
    And the system should display a validation error

  Scenario: Rating fails due to database error
    Given the user is authenticated
    And the database service is unavailable
    When the user attempts to submit a rating
    Then the system should show an error message
