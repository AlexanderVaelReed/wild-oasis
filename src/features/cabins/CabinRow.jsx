import styled from 'styled-components';
import { useMutation, useQueryClient } from '@tanstack/react-query';
// import { HiPencil, HiTrash, HiSquare2Stack } from 'react-icons/hi2';
// import Menus from '../../ui/Menus';
// import Modal from '../../ui/Modal';
// import ConfirmDelete from '../../ui/ConfirmDelete';
import { formatCurrency } from '../../utils/helpers';
import { deleteCabin } from '../../services/apiCabins';
// import { useCreateCabin } from './useCreateCabin';
// import CreateCabinForm from './CreateCabinForm';

// v1
const TableRow = styled.div`
  display: grid;
  grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr;
  column-gap: 2.4rem;
  align-items: center;
  padding: 1.4rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`;

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  /* transform: scale(1.66666) translateX(-2px); */
  transform: scale(1.5) translateX(-7px);
`;

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: 'Sono';
`;

const Price = styled.div`
  font-family: 'Sono';
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: 'Sono';
  font-weight: 500;
  color: var(--color-green-700);
`;

function CabinRow({ cabin }) {
  const {
    id: cabinId,
    name,
    maxCapacity,
    regularPrice,
    discount,
    image,
    
  } = cabin;

  // const { mutate: deleteCabin, isLoading: isDeleting } = useDeleteCabin();
  // const { mutate: createCabin } = useCreateCabin();

  // function handleDuplicate() {
  //   createCabin({
  //     name: `${name} duplicate`,
  //     maxCapacity,
  //     regularPrice,
  //     discount,
  //     image,
  //     description,
  //   });
  // }
  const queryClient = useQueryClient();
  const { isLoading: isDeleting, mutate } = useMutation({
    mutationFn: deleteCabin,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cabins'] }),
   
  });

  return (
    <TableRow>
      <Img src={image} alt={name} />
      <Cabin>{name}</Cabin>
      <div>fit up {maxCapacity}</div>
      <Price>{formatCurrency(regularPrice)}</Price>
      <Discount>{formatCurrency(discount)}</Discount>
      <button onClick={() => mutate(cabinId)} disabled={isDeleting}>
        Delete
      </button>
      {/* <Menus>
        <Menus.Item icon={<HiPencil />} to={`/cabins/${cabinId}`}>
          Edit
        </Menus.Item>
        <Menus.Item icon={<HiSquare2Stack />} onClick={handleDuplicate}>
          Duplicate
        </Menus.Item>
        <Menus.Item
          icon={<HiTrash />}
          onClick={() => setIsConfirmDeleteOpen(true)}
        >
          Delete
        </Menus.Item>
      </Menus> */}
      {/* <Modal
        isOpen={isConfirmDeleteOpen}
        onClose={() => setIsConfirmDeleteOpen(false)}
      >
        <ConfirmDelete
          title="Are you sure you want to delete this cabin?"
          message="This action cannot be undone."
          onCancel={() => setIsConfirmDeleteOpen(false)}
          onConfirm={() => deleteCabin(cabinId)}
          isLoading={isDeleting}
        />
      </Modal> */}
      
    </TableRow>
  );
}

export default CabinRow;
