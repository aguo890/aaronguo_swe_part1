### **My Design Philosophy**

I designed this database to function as a GW-specific relationship manager, moving beyond a generic student template. Here’s the thinking behind my approach:

*   **Starting with What’s Real: Using GW Identifiers.** My first decision was to structure the entire system around the university's real identifiers: `NetID` as the main key for people, and the 5-digit `CRN` for specific classes. Since I know these are the unique keys GW's own systems use, building my design around them ensures it's both realistic and robust.
*   **Getting the Details Right: Granularity.** I recognized that a "class" at GW is really two things: the abstract `Course` itself (like "CSCI 1111") and a specific `Section` of that course in a given semester, taught by one professor, with its own CRN. By separating these concepts into their own tables, the database can capture a much more accurate picture of a student's actual academic path.
*   **Making it Flexible: A Data-Driven Structure.** Instead of hard-coding the names of schools or residence hall types, I put them into their own tables. For example, by putting school names like "Columbian College" or "Elliott School" in a dedicated `Schools` table, we can easily add new schools in the future without having to rewrite any part of the database’s core structure.

### **Entity-Relationship Diagram (ERD)**

Here is the visual blueprint for the tables I’ve designed and how they all connect.

```mermaid
erDiagram
    People {
        varchar NetID PK "GW NetID"
        varchar GWID UNIQUE "Gxxxxxxxx"
        varchar Name
        varchar ClassYear
        date Birthday
        varchar PhoneNumber
    }

    Roles {
        int RoleID PK
        varchar RoleName UNIQUE "e.g., Student, Staff, Law Student"
    }

    People_Roles {
        varchar NetID FK
        int RoleID FK
    }

    Emails {
        int EmailID PK
        varchar NetID FK
        varchar EmailAddress UNIQUE
        boolean IsPrimary
    }

    Schools {
        int SchoolID PK
        varchar SchoolName UNIQUE "e.g., Columbian College of Arts and Sciences"
    }

    Departments {
        int DeptID PK
        varchar DeptCode UNIQUE "e.g., CSCI, BISC"
        varchar DeptName
        int SchoolID FK
    }

    Majors {
        int MajorID PK
        varchar MajorCode UNIQUE "e.g., ACCY, BADM"
        varchar MajorName
        int DeptID FK
    }

    People_Majors {
        varchar NetID FK
        int MajorID FK
    }

    Courses {
        int CourseID PK
        varchar CourseCode "e.g., CSCI 1111"
        varchar Title "e.g., Introduction to Computer Programming"
        int Credits
        int DeptID FK
    }

    Professors {
        int ProfessorID PK
        varchar ProfessorName
        int DeptID FK
    }

    Sections {
        int CRN PK "Course Registration Number (5 digits)"
        int CourseID FK
        varchar SectionNumber "e.g., 10, 11, R15"
        int ProfessorID FK
        varchar Semester
        int Year
    }

    Enrollments {
        varchar NetID FK
        int CRN FK
        varchar Grade
        varchar Notes_PersonalConnection "e.g., Sat next to them, lab partner"
    }

    Clubs {
        int ClubID PK
        varchar ClubName "e.g., ACM"
        varchar Description
    }

    Club_Memberships {
        int MembershipID PK
        varchar NetID FK
        int ClubID FK
        varchar Role_in_Club "e.g., President, Member"
        int StartYear
        int EndYear
    }

    Residences {
        int ResidenceID PK
        varchar Name "e.g., Thurston Hall, Amsterdam Hall"
        varchar Location_OnCampus
        varchar Classification "e.g., Freshman-Only, Upperclass"
    }

    Housing_History {
        varchar NetID FK
        int ResidenceID FK
        varchar AcademicYear "e.g., 2021-2022"
    }

    People_Connections {
        int ConnectionID PK
        varchar Source_Person_NetID FK "The person making the connection"
        varchar Target_Person_NetID FK "The person being described"
        varchar RelationshipType "e.g., Friend, Close Friend, Classmate"
        text Context_Origin_Story "e.g., Met at a party on 20th St"
        int Origin_CRN FK "(Nullable) Link to the class section where met"
        int Origin_MembershipID FK "(Nullable) Link to the club role where met"
        varchar Met_Through_NetID FK "(Nullable) Link to a mutual friend"
    }

    People ||--o{ People_Roles : "has role"
    Roles ||..|{ People_Roles : "role of"
    People ||--o{ Emails : "has"
    People ||--o{ People_Majors : "has major"
    Majors ||..|{ People_Majors : "major of"
    People ||--o{ Enrollments : "enrolls in"
    Sections ||--|{ Enrollments : "is enrolled by"
    People ||--o{ Club_Memberships : "has"
    Clubs ||..|{ Club_Memberships : "member of"
    People ||--o{ Housing_History : "lived in"
    Residences ||..|{ Housing_History : "residence for"
    People }o--o{ People_Connections : "is source of"
    People }o--o{ People_Connections : "is target of"

    Schools ||--|{ Departments : "contains"
    Departments ||--|{ Majors : "offers"
    Departments ||--|{ Courses : "contains"
    Departments ||--|{ Professors : "has"

    Courses ||--o{ Sections : "has"
    Professors ||--o{ Sections : "teaches"
```

### **Breaking Down the Tables**

Here is a more detailed breakdown of each table’s purpose and how they work together.

#### **Core Academic & Identity Tables**

*   **`People`**: This is the central table, holding the basic information for every person in the database. I used the `NetID` as the primary key since it's the true unique identifier for a person at GW.
*   **`Roles` & `People_Roles`**: These tables are my solution for handling the different email address rules. A person can be both a student and staff, so the `People_Roles` table links a `NetID` to all the roles they have. The application logic can then look at these roles to figure out the right email alias.
*   **`Schools`**, **`Departments`**, **`Majors`**, and **`Courses`**: I structured these hierarchically to match how the university actually works. A `School` (like SEAS) contains `Departments` (like `CSCI`), which in turn offer `Majors` and `Courses`. This keeps the academic catalog organized and correctly reflects relationships.
*   **`Professors`**: A straightforward list of professors and their home departments.
*   **`Sections`**: This is probably the most important academic table because it represents a *real class students can sign up for*. The `CRN` is the primary key because it’s the only number that uniquely identifies one specific section of a course in a single semester.

#### **Tracking the Lived College Experience**

*   **`Enrollments`**: This table connects a person to the class section they took. It's the right place for personal, context-specific info like the `Grade` they got or a personal `Note` about how I knew them from that class.
*   **`Clubs`**: A simple directory of all the student organizations.
*   **`Club_Memberships`**: To capture the fact that roles change over time (like my own experience in ACM), this table models club involvement as a history. A `MembershipID` gives me a unique reference for each specific role a person held, allowing connections to be traced back to that time ("met when she was Treasurer in 2022").
*   **`Residences` & `Housing_History`**: The `Residences` table lists the dorms and, crucially, stores their `Classification` (e.g., "Freshman-Only" for Thurston). The `Housing_History` table then simply creates a record of which person lived in which residence during which academic year.

#### **Mapping the Social Graph**

*   **`People_Connections`**: I designed this table specifically to meet the tricky requirement of "one-way street" friendships.
    *   By using a `Source_Person_NetID` and a `Target_Person_NetID`, I can create a directional link. A record means that the "Source" person thinks of the "Target" person with that relationship type, without assuming it’s reciprocal.
    *   To capture the "origin story," I used a series of nullable foreign keys. If we met in a class, I'd fill in the `Origin_CRN`. If we met through a club, the `Origin_MembershipID`. If through a mutual friend, the `Met_Through_NetID`. For everything else, the plain text `Context_Origin_Story` field works as a catch-all.

### **How This Design Solves The Key Problems**

To bring it all together, here’s how my design choices answer the main questions from the prompt.

*   **Arranging and Linking Information:** The main goal is to connect information logically. The most important technique I used is the "junction table" for handling all the "many-to-many" relationships. A person can have many majors, and a major is taken by many people, so the `People_Majors` table sits in the middle to link them. The same pattern is used for class `Enrollments`, `Club_Memberships`, and `Housing_History`. This is the standard, most effective way to model these complex relationships.

*   **Preventing Redundancy:** This is the biggest payoff of the junction-table approach. Instead of writing the name "Thurston Hall" hundreds of times in the database for every resident, I only store that name *once* in the `Residences` table. Every other table that needs to refer to it simply uses its small, numerical `ResidenceID`. This makes the database significantly more efficient and prevents errors. If the name ever needs correcting, I only have to change it in one place.

*   **Maintaining Data Integrity:** The foreign keys are the glue that holds everything together and enforces the rules. They ensure that you can't have an `Enrollment` record pointing to a `CRN` that doesn't exist, or a `Major` assigned to a `Department` from the wrong `School`. These links aren’t just lines on a diagram; they represent a set of rules that keep the data clean and reliable.