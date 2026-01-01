
import datetime
import uuid

class Task:
    PRIORITY_HIGH = "High"
    PRIORITY_MEDIUM = "Medium"
    PRIORITY_LOW = "Low"

    STATUS_PENDING = "Pending"
    STATUS_DONE = "Done"

    PRIORITY_ORDER = {PRIORITY_HIGH: 3, PRIORITY_MEDIUM: 2, PRIORITY_LOW: 1}

    def __init__(self, title, priority, notes=None, due_date=None):
        self.id = str(uuid.uuid4())  # Unique ID for each task
        self.title = title
        self.priority = priority
        self.notes = notes
        self.status = self.STATUS_PENDING
        self.created_at = datetime.datetime.now()
        self.due_date = self._parse_due_date(due_date)

    def _parse_due_date(self, due_date_str):
        if due_date_str:
            try:
                # Attempt to parse YYYY-MM-DD format
                return datetime.datetime.strptime(due_date_str, "%Y-%m-%d")
            except ValueError:
                # If parsing fails, return None (or raise an error, depending on desired strictness)
                return None
        return None

    def __repr__(self):
        return (f"Task(id='{self.id[:8]}...', title='{self.title}', "
                f"priority='{self.priority}', status='{self.status}', "
                f"due_date='{self.due_date.strftime("%Y-%m-%d") if self.due_date else "N/A"}')")

    def is_overdue(self):
        if self.due_date and self.status == self.STATUS_PENDING:
            # Compare only date parts, ignore time for overdue check
            return datetime.date.today() > self.due_date.date()
        return False

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "priority": self.priority,
            "notes": self.notes,
            "status": self.status,
            "created_at": self.created_at.isoformat(),
            "due_date": self.due_date.isoformat() if self.due_date else None,
        }

class TaskManager:
    def __init__(self):
        self.tasks = []

    def add_task(self, title, priority, notes=None, due_date=None):
        task = Task(title, priority, notes, due_date)
        self.tasks.append(task)
        return task

    def get_task_by_id(self, task_id):
        return next((task for task in self.tasks if task.id == task_id), None)

    def get_task_by_title(self, title):
        # Return the first task found with a matching title
        return next((task for task in self.tasks if task.title.lower() == title.lower()), None)

    def delete_task(self, identifier):
        # Identifier can be ID or title
        task_to_delete = self.get_task_by_id(identifier) or self.get_task_by_title(identifier)
        if task_to_delete:
            self.tasks.remove(task_to_delete)
            return True
        return False

    def update_task(self, task_id, new_title=None, new_priority=None, new_notes=None, new_due_date=None, new_status=None):
        task = self.get_task_by_id(task_id)
        if task:
            if new_title: task.title = new_title
            if new_priority: task.priority = new_priority
            if new_notes: task.notes = new_notes
            if new_due_date:
                parsed_date = task._parse_due_date(new_due_date)
                if parsed_date: task.due_date = parsed_date
                else: return False # Invalid date format
            if new_status: task.status = new_status
            return True
        return False

    def toggle_task_status(self, identifier):
        task = self.get_task_by_id(identifier) or self.get_task_by_title(identifier)
        if task:
            if task.status == Task.STATUS_PENDING:
                task.status = Task.STATUS_DONE
            else:
                task.status = Task.STATUS_PENDING
            return True
        return False

    def get_all_tasks(self):
        # Sort by Priority (High to Low) then Created At (Earliest to Latest)
        # Using negative priority logic: High(3) -> -3, Medium(2) -> -2, Low(1) -> -1
        return sorted(self.tasks,
                      key=lambda t: (-Task.PRIORITY_ORDER.get(t.priority, 0), t.created_at))

    def get_one_thing(self):
        pending_tasks = [task for task in self.tasks if task.status == Task.STATUS_PENDING]
        if not pending_tasks:
            return None

        # Sort same as get_all_tasks to find the top one
        sorted_pending = sorted(pending_tasks,
                                key=lambda t: (-Task.PRIORITY_ORDER.get(t.priority, 0), t.created_at))
        
        return sorted_pending[0]


def view_all_tasks_cli(task_manager):
    print("\n--- All Tasks ---")
    tasks = task_manager.get_all_tasks()
    if not tasks:
        print("No tasks found.")
    else:
        for task in tasks:
            status_icon = "✅" if task.status == Task.STATUS_DONE else "❌"
            date_str = task.created_at.strftime('%Y-%m-%d %H:%M')
            print(f"{status_icon} [{task.priority}] {task.title} (ID: {task.id[:8]}...) - {date_str}")
            if task.notes:
                print(f"    Notes: {task.notes}")

def show_one_thing_cli(task_manager):
    print("\n--- 🌟 YOUR ONE THING 🌟 ---")
    task = task_manager.get_one_thing()
    if task:
        print(f"Focus on this task first! ✅")
        print(f"Title: {task.title}")
        print(f"Priority: {task.priority}")
        if task.notes:
            print(f"Notes: {task.notes}")
    else:
        print("You have no pending tasks! Good job! 🎉")

def mark_task_complete_cli(task_manager):
    print("\n--- Mark Task as Complete/Pending ---")
    identifier = input("Enter Task ID or Title: ")
    if task_manager.toggle_task_status(identifier):
        print(f"Task status toggled successfully.")
    else:
        print("Task not found.")

def update_task_cli(task_manager):
    print("\n--- Update Task ---")
    identifier = input("Enter Task ID or Title to update: ")
    task = task_manager.get_task_by_id(identifier) or task_manager.get_task_by_title(identifier)
    
    if not task:
        print("Task not found.")
        return

    print(f"Updating '{task.title}'. Press Enter to keep current value.")
    new_title = input(f"New Title [{task.title}]: ")
    new_priority = input(f"New Priority [{task.priority}]: ").capitalize()
    if new_priority and new_priority not in [Task.PRIORITY_HIGH, Task.PRIORITY_MEDIUM, Task.PRIORITY_LOW]:
         if new_priority: print("Invalid priority. Keeping current.")
         new_priority = None
         
    new_notes = input(f"New Notes [{task.notes}]: ")
    new_due_date = input(f"New Due Date [{task.due_date.strftime('%Y-%m-%d') if task.due_date else 'None'}]: ")

    task_manager.update_task(
        task.id, 
        new_title if new_title else None,
        new_priority if new_priority else None,
        new_notes if new_notes else None,
        new_due_date if new_due_date else None
    )
    print("Task updated.")

def delete_task_cli(task_manager):
    print("\n--- Delete Task ---")
    identifier = input("Enter Task ID or Title to delete: ")
    if task_manager.delete_task(identifier):
        print("Task deleted successfully.")
    else:
        print("Task not found.")

def display_menu():
    print("\n--- One Thing Todo App ---")
    print("1. Add Task")
    print("2. View All Tasks")
    print("3. Show One Thing")
    print("4. Mark Task as Complete/Pending")
    print("5. Update Task")
    print("6. Delete Task")
    print("7. Exit")
    print("--------------------------")

def add_task_cli(task_manager):
    print("\n--- Add New Task ---")
    title = input("Task Title: ")
    while not title.strip():
        print("Title is required.")
        title = input("Task Title: ")
        
    priority = input(f"Priority ({Task.PRIORITY_HIGH}/{Task.PRIORITY_MEDIUM}/{Task.PRIORITY_LOW}): ").capitalize()
    while priority not in [Task.PRIORITY_HIGH, Task.PRIORITY_MEDIUM, Task.PRIORITY_LOW]:
        priority = input(f"Invalid priority. Please enter {Task.PRIORITY_HIGH}, {Task.PRIORITY_MEDIUM}, or {Task.PRIORITY_LOW}: ").capitalize()
    notes = input("Notes (optional): ")
    due_date = input("Due Date (YYYY-MM-DD, optional): ")

    task = task_manager.add_task(title, priority, notes if notes else None, due_date if due_date else None)
    print(f"Task '{task.title}' added with ID: {task.id[:8]}...")

def main():
    task_manager = TaskManager()
    while True:
        display_menu()
        choice = input("Enter your choice: ")

        if choice == '1':
            add_task_cli(task_manager)
        elif choice == '2':
            view_all_tasks_cli(task_manager)
        elif choice == '3':
            show_one_thing_cli(task_manager)
        elif choice == '4':
            mark_task_complete_cli(task_manager)
        elif choice == '5':
            update_task_cli(task_manager)
        elif choice == '6':
            delete_task_cli(task_manager)
        elif choice == '7':
            print("Exiting One Thing App. Goodbye! 👋")
            break
        else:
            print("Invalid choice. Please try again.")

if __name__ == "__main__":
    main()
