import { useState, useEffect } from 'react';
import { userService } from '../services/api';
import { useDebounce } from '../hooks/useDebounce';
import { ITEMS_PER_PAGE } from '../utils/constants';
import Card from '../components/Card';
import Table from '../components/Table';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    fetchUsers();
  }, [currentPage, debouncedSearch]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      if (debouncedSearch) {
        const searchResults = await userService.searchUsers(debouncedSearch);
        setUsers(searchResults);
        setTotalPages(Math.ceil(searchResults.length / ITEMS_PER_PAGE));
      } else {
        const response = await userService.getUsers(currentPage, ITEMS_PER_PAGE);
        setUsers(response.data);
        setTotalPages(Math.ceil(response.total / ITEMS_PER_PAGE));
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      header: 'ID',
      accessor: 'id',
    },
    {
      header: 'Name',
      accessor: 'name',
      render: (user) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
            {user.name.charAt(0)}
          </div>
          <span className="font-medium">{user.name}</span>
        </div>
      ),
    },
    {
      header: 'Email',
      accessor: 'email',
    },
    {
      header: 'Company',
      accessor: 'company',
      render: (user) => user.company.name,
    },
    {
      header: 'City',
      accessor: 'address',
      render: (user) => user.address.city,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            User Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage and view all users in the system
          </p>
        </div>
        <div className="mt-4 md:mt-0 w-full md:w-96">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by name or email..."
          />
        </div>
      </div>

      <Card>
        {loading ? (
          <div className="py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No users found
            </p>
          </div>
        ) : (
          <>
            <Table columns={columns} data={users} />
            {!debouncedSearch && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}
      </Card>
    </div>
  );
};

export default Users;
