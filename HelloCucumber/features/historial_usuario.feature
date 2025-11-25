Feature: The Episode Where Users Review Their Rating History

  Scenario: User views their full review history
    Given the user is authenticated
    And the user has existing reviews
    When the user opens their profile history
    Then the system should display all past reviews

  Scenario: User has no reviews yet
    Given the user is authenticated
    And the user has no reviews
    When the user opens their profile history
    Then the system should show a message indicating no history

  Scenario: History retrieval fails due to server error
    Given the user is authenticated
    And the review history service is unavailable
    When the user opens their profile history
    Then the system should show an error message
