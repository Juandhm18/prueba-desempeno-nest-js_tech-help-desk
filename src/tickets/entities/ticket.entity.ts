import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { TicketStatus } from '../../common/enums/ticket-status.enum';
import { TicketPriority } from '../../common/enums/ticket-priority.enum';
import { Client } from '../../clients/entities/client.entity';
import { Technician } from '../../technicians/entities/technician.entity';
import { Category } from '../../categories/entities/category.entity';

/**
 * Ticket Entity
 * Represents a support issue reported by a client.
 */
@Entity('tickets')
export class Ticket {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column({
        type: 'enum',
        enum: TicketStatus,
        default: TicketStatus.OPEN,
    })
    status: TicketStatus;

    @Column({
        type: 'enum',
        enum: TicketPriority,
        default: TicketPriority.LOW,
    })
    priority: TicketPriority;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    /**
     * Relationships
     * Many Tickets belong to One Client.
     * Many Tickets belong to One Category.
     * Many Tickets can be assigned to One Technician.
     */

    @ManyToOne(() => Client, (client) => client.tickets, { nullable: false })
    @JoinColumn({ name: 'clientId' })
    client: Client;

    @Column()
    clientId: number;

    @ManyToOne(() => Technician, (technician) => technician.tickets, { nullable: true })
    @JoinColumn({ name: 'technicianId' })
    technician: Technician;

    @Column({ nullable: true })
    technicianId: number;

    @ManyToOne(() => Category, (category) => category.tickets, { nullable: false })
    @JoinColumn({ name: 'categoryId' })
    category: Category;

    @Column()
    categoryId: number;
}
